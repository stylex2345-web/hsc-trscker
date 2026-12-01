import React, { useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Download, Info, Plus, Search, Upload, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatMinutesToHours, getSubjectCompletion } from '../services/analyticsService';
import { SubjectIcon } from '../components/SubjectIcon';
import { Subject } from '../types';
import { HSC_SUBJECT_CATALOG, createChapterFromTemplate } from '../data/syllabusData';
import { exportFileCrossPlatform } from '../services/nativeBridge';

const SUBJECT_COLORS = ['#8B5CF6', '#6366F1', '#38BDF8', '#10B981', '#F59E0B', '#EC4899', '#14B8A6'];

export const SubjectsPage: React.FC = () => {
  const { subjects, chapters, addOrUpdateSubject, saveManyChapters, pushToast } = useApp();
  const navigate = useNavigate();

  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [addModalOpen, setAddModalOpen] = useState(false);

  const [newName, setNewName] = useState('');
  const [newCode, setNewCode] = useState('');
  const [newPaper, setNewPaper] = useState<Subject['paper']>('1st Paper');
  const [newColor, setNewColor] = useState(SUBJECT_COLORS[0]);
  const [newIsOptional, setNewIsOptional] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    return subjects.filter((s) => {
      const matchesQuery =
        s.name.toLowerCase().includes(query.toLowerCase()) ||
        s.code.toLowerCase().includes(query.toLowerCase());
      const matchesCat = categoryFilter === 'All' || s.category === categoryFilter;
      return matchesQuery && matchesCat;
    });
  }, [subjects, query, categoryFilter]);

  const handleAddCustomSubject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const id = `subj-custom-${Date.now()}`;
    const subject: Subject = {
      id,
      code: newCode.trim().toUpperCase() || `CUS-${subjects.length + 1}`,
      name: newName.trim(),
      shortName: newName.trim().slice(0, 18),
      paper: newPaper,
      category: 'Custom',
      isOptional: newIsOptional,
      color: newColor,
      iconName: 'BookOpen',
      syllabusVersion: 'custom',
      isCustom: true,
      order: subjects.length + 1,
      createdAt: new Date().toISOString(),
    };
    await addOrUpdateSubject(subject);
    const starterChapter = createChapterFromTemplate(id, 1, 'Chapter 1: Foundation', ['Core Concepts']);
    await saveManyChapters([starterChapter]);
    setNewName('');
    setNewCode('');
    setAddModalOpen(false);
    pushToast({ title: 'Subject Added', description: subject.name, tone: 'success' });
  };

  const handleAddFromCatalog = async (code: string) => {
    const tpl = HSC_SUBJECT_CATALOG.find((s) => s.code === code);
    if (!tpl) return;
    const exists = subjects.some((s) => s.code === code);
    if (exists) {
      pushToast({ title: 'Already Added', description: `${tpl.name} is already in your list.`, tone: 'info' });
      return;
    }
    const id = `subj-${tpl.code.toLowerCase()}`;
    await addOrUpdateSubject({
      id,
      code: tpl.code,
      name: tpl.name,
      shortName: tpl.shortName,
      paper: tpl.paper,
      category: tpl.category,
      isOptional: false,
      color: tpl.color,
      iconName: tpl.iconName,
      syllabusVersion: 'editable-sample',
      isCustom: false,
      order: subjects.length + 1,
      createdAt: new Date().toISOString(),
    });
    const newChs = tpl.chapters.map((c) => createChapterFromTemplate(id, c.number, c.title, c.topics));
    await saveManyChapters(newChs);
    setAddModalOpen(false);
    pushToast({ title: 'Subject Added', description: tpl.name, tone: 'success' });
  };

  const handleExportSyllabusJson = async () => {
    const payload = {
      format: 'hsc-study-os-syllabus-v1',
      exportedAt: new Date().toISOString(),
      subjects: subjects.map((s) => ({
        ...s,
        chapters: chapters
          .filter((c) => c.subjectId === s.id)
          .map((c) => ({
            chapterNumber: c.chapterNumber,
            title: c.title,
            topics: c.topics.map((t) => t.title),
          })),
      })),
    };
    await exportFileCrossPlatform(
      'hsc-syllabus-export.json',
      JSON.stringify(payload, null, 2),
      'application/json'
    );
    pushToast({ title: 'Syllabus Exported', description: 'Saved as JSON file.', tone: 'success' });
  };

  const handleImportSyllabusJson = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      pushToast({ title: 'File too large', description: 'Max syllabus JSON size is 5MB.', tone: 'error' });
      return;
    }
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as {
        subjects?: Array<{
          code?: string;
          name: string;
          paper?: Subject['paper'];
          color?: string;
          chapters?: Array<{ chapterNumber?: number; title: string; topics?: string[] }>;
        }>;
      };
      if (!Array.isArray(parsed.subjects)) {
        throw new Error('Missing subjects array');
      }
      for (const s of parsed.subjects) {
        if (!s.name) continue;
        const id = `subj-imp-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`;
        await addOrUpdateSubject({
          id,
          code: s.code || 'IMP',
          name: s.name,
          shortName: s.name.slice(0, 18),
          paper: s.paper || 'Single',
          category: 'Custom',
          isOptional: false,
          color: s.color || '#8B5CF6',
          iconName: 'BookOpen',
          syllabusVersion: 'custom',
          isCustom: true,
          order: subjects.length + 1,
          createdAt: new Date().toISOString(),
        });
        if (Array.isArray(s.chapters)) {
          const chs = s.chapters.map((ch, idx) =>
            createChapterFromTemplate(id, ch.chapterNumber ?? idx + 1, ch.title, ch.topics ?? [])
          );
          await saveManyChapters(chs);
        }
      }
      pushToast({ title: 'Syllabus Imported', description: 'Custom subjects & chapters added.', tone: 'success' });
    } catch {
      pushToast({ title: 'Import Failed', description: 'Please select a valid HSC syllabus JSON file.', tone: 'error' });
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            My Subjects & Syllabus
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Manage 1st & 2nd paper chapters, topics, and syllabus versions.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={handleImportSyllabusJson}
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#141827] text-xs font-medium hover:bg-slate-100 dark:hover:bg-[#1B2033]"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Import JSON</span>
          </button>
          <button
            onClick={handleExportSyllabusJson}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#141827] text-xs font-medium hover:bg-slate-100 dark:hover:bg-[#1B2033]"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export JSON</span>
          </button>
          <button
            onClick={() => setAddModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Subject</span>
          </button>
        </div>
      </div>

      {/* Editable Sample Syllabus Notice */}
      <div className="rounded-xl border border-slate-200 dark:border-white/8 bg-white dark:bg-[#141827] px-4 py-3 flex items-start gap-3 text-xs text-slate-600 dark:text-slate-300">
        <Info className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
        <span>
          <strong>Syllabus Accuracy Note:</strong> Pre-loaded chapters are labeled as{' '}
          <em>Editable Sample HSC Syllabus</em>. Open any subject to add, rename, reorder, delete chapters, or switch between full and custom syllabus modes.
        </span>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search subjects or codes..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#141827] text-sm"
          />
        </div>

        <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-[#141827] border border-slate-200 dark:border-white/8 overflow-x-auto">
          {['All', 'Compulsory', 'Science', 'Business Studies', 'Humanities', 'Custom'].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                categoryFilter === cat
                  ? 'bg-white dark:bg-[#1B2033] text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Subject Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-white/8 bg-white dark:bg-[#141827] p-10 text-center">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            No matching subjects found. Add a subject from the HSC catalog or create a custom one.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((subj) => {
            const subjChapters = chapters.filter((c) => c.subjectId === subj.id);
            const completed = subjChapters.filter(
              (c) => c.status === 'Completed' || c.status === 'Mastered'
            ).length;
            const totalMinutes = subjChapters.reduce((sum, c) => sum + c.timeSpentMinutes, 0);
            const pct = getSubjectCompletion(subj.id, chapters);

            return (
              <button
                key={subj.id}
                onClick={() => navigate(`/subjects/${subj.id}`)}
                className="rounded-2xl border border-slate-200 dark:border-white/8 bg-white dark:bg-[#141827] hover:border-violet-500/40 p-5 text-left transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                        style={{ backgroundColor: `${subj.color}20` }}
                      >
                        <SubjectIcon name={subj.iconName} className="w-5 h-5" color={subj.color} />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white truncate">
                          {subj.name}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          {subj.code} · {subj.paper}
                          {subj.isOptional ? ' · Optional (4th)' : ''}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono-tabular text-sm font-bold text-slate-900 dark:text-white shrink-0">
                      {pct}%
                    </span>
                  </div>

                  <div className="mt-4 h-1.5 rounded-full bg-slate-100 dark:bg-white/8 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${pct}%`, backgroundColor: subj.color }}
                    />
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/6 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>
                    {completed}/{subjChapters.length} chapters
                  </span>
                  <span>
                    {formatMinutesToHours(totalMinutes)} ·{' '}
                    {subj.syllabusVersion === 'editable-sample' ? 'Sample Syllabus' : 'Custom'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Add Subject Modal */}
      {addModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#141827] p-6 max-h-[88vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-lg font-semibold">Add Subject</h2>
              <button
                onClick={() => setAddModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mb-6">
              <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                Add from HSC Catalog
              </h3>
              <div className="max-h-44 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-2 pr-1">
                {HSC_SUBJECT_CATALOG.filter((c) => !subjects.some((s) => s.code === c.code)).map((tpl) => (
                  <button
                    key={tpl.code}
                    onClick={() => handleAddFromCatalog(tpl.code)}
                    className="p-2.5 rounded-xl border border-slate-200 dark:border-white/8 bg-slate-50 dark:bg-[#1B2033] hover:border-violet-500/40 text-left text-xs font-medium truncate"
                  >
                    + {tpl.name}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleAddCustomSubject} className="pt-4 border-t border-slate-200 dark:border-white/8 space-y-3">
              <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Or Create Custom Subject
              </h3>
              <input
                type="text"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Subject name (e.g., Statistics 1st Paper)"
                className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#1B2033] px-3 py-2.5 text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  value={newCode}
                  onChange={(e) => setNewCode(e.target.value)}
                  placeholder="Code (e.g., STAT-1)"
                  className="rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#1B2033] px-3 py-2.5 text-sm"
                />
                <select
                  value={newPaper}
                  onChange={(e) => setNewPaper(e.target.value as Subject['paper'])}
                  className="rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#1B2033] px-3 py-2.5 text-sm"
                >
                  <option value="1st Paper">1st Paper</option>
                  <option value="2nd Paper">2nd Paper</option>
                  <option value="Single">Single Paper</option>
                </select>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {SUBJECT_COLORS.map((c) => (
                    <button
                      type="button"
                      key={c}
                      onClick={() => setNewColor(c)}
                      className={`w-6 h-6 rounded-full ${newColor === c ? 'ring-2 ring-offset-2 ring-violet-500' : ''}`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
                <label className="inline-flex items-center gap-2 text-xs">
                  <input
                    type="checkbox"
                    checked={newIsOptional}
                    onChange={(e) => setNewIsOptional(e.target.checked)}
                    className="accent-violet-600"
                  />
                  Optional Subject
                </label>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 dark:border-white/10 text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium"
                >
                  Create Subject
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
