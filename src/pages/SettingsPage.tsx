import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bell, Cloud, Database, Download, FileSpreadsheet, RotateCcw, Trash2, Upload } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  exportAllDataToJson,
  exportStudyStatsToCsv,
} from '../db/database';
import { exportFileCrossPlatform } from '../services/nativeBridge';
import {
  NotificationPermissionState,
  checkNotificationPermission,
  requestNotificationPermission,
} from '../services/notificationsService';
import { testCloudConnection } from '../services/cloudSyncService';
import {
  AcademicGroup,
  EducationBoard,
  ThemePreference,
  UserProfile,
} from '../types';

const BOARDS: EducationBoard[] = [
  'Dhaka',
  'Chattogram',
  'Cumilla',
  'Rajshahi',
  'Jashore',
  'Barishal',
  'Sylhet',
  'Dinajpur',
  'Mymensingh',
  'Madrasah',
  'Technical',
  'Other',
];

export const SettingsPage: React.FC = () => {
  const {
    profile,
    subjects,
    chapters,
    sessions,
    exams,
    cloudConfig,
    updateProfile,
    addOrUpdateSubject,
    updateCloudConfig,
    importBackup,
    loadSampleData,
    clearSampleData,
    resetAllData,
    pushToast,
  } = useApp();
  const navigate = useNavigate();

  const [permState, setPermState] = useState<NotificationPermissionState>('prompt');
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [cloudUrl, setCloudUrl] = useState(cloudConfig.supabaseUrl);
  const [cloudKey, setCloudKey] = useState(cloudConfig.supabaseAnonKey);
  const [cloudTestMsg, setCloudTestMsg] = useState('');
  const importRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    checkNotificationPermission().then(setPermState);
  }, []);

  if (!profile) return null;

  const saveField = (patch: Partial<UserProfile>) => {
    updateProfile({ ...profile, ...patch });
  };

  const handleRequestNotifications = async () => {
    const res = await requestNotificationPermission();
    setPermState(res);
    if (res === 'granted') {
      saveField({ notificationsEnabled: true });
      pushToast({ title: 'Notifications Enabled', tone: 'success' });
    } else {
      pushToast({
        title: 'Permission Not Granted',
        description: 'Follow the instructions below to allow notifications in browser/Android settings.',
        tone: 'warning',
      });
    }
  };

  const handleExportJson = async () => {
    const payload = await exportAllDataToJson();
    await exportFileCrossPlatform(
      `hsc-study-os-backup-${new Date().toISOString().slice(0, 10)}.json`,
      JSON.stringify(payload, null, 2),
      'application/json'
    );
    pushToast({ title: 'JSON Backup Exported', tone: 'success' });
  };

  const handleExportCsv = async () => {
    const csv = exportStudyStatsToCsv(subjects, chapters, sessions, exams);
    await exportFileCrossPlatform(
      `hsc-study-stats-${new Date().toISOString().slice(0, 10)}.csv`,
      csv,
      'text/csv'
    );
    pushToast({ title: 'CSV Statistics Exported', tone: 'success' });
  };

  const handleImportJson = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      await importBackup(text);
    } catch (err) {
      pushToast({
        title: 'Import Failed',
        description: err instanceof Error ? err.message : 'Invalid backup file.',
        tone: 'error',
      });
    } finally {
      e.target.value = '';
    }
  };

  const handleSetOptionalSubject = async (subjectId: string) => {
    for (const s of subjects) {
      const shouldBeOptional = s.id === subjectId;
      if (s.isOptional !== shouldBeOptional) {
        await addOrUpdateSubject({ ...s, isOptional: shouldBeOptional });
      }
    }
    const chosen = subjects.find((s) => s.id === subjectId);
    saveField({ optionalSubjectId: chosen?.code ?? '' });
    pushToast({ title: 'Optional Subject Updated', tone: 'success' });
  };

  const handleSaveCloud = async () => {
    const nextCfg = {
      ...cloudConfig,
      enabled: Boolean(cloudUrl.trim() && cloudKey.trim()),
      supabaseUrl: cloudUrl.trim(),
      supabaseAnonKey: cloudKey.trim(),
    };
    const test = await testCloudConnection(nextCfg);
    setCloudTestMsg(test.message);
    if (test.ok) {
      await updateCloudConfig(nextCfg);
      pushToast({ title: 'Cloud Sync Saved', tone: 'success' });
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          Settings
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Customize your academic profile, theme, notifications, timer, revisions, and offline backups.
        </p>
      </div>

      {/* Academic Profile */}
      <section className="rounded-2xl border border-slate-200 dark:border-white/8 bg-white dark:bg-[#141827] p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-base font-semibold">Academic Profile</h2>
          <button
            onClick={() => navigate('/onboarding')}
            className="text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline"
          >
            Re-run Setup Wizard
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block">
            <span className="text-xs text-slate-500 dark:text-slate-400">Student Name</span>
            <input
              type="text"
              value={profile.name}
              onChange={(e) => saveField({ name: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#1B2033] px-3 py-2 text-sm"
            />
          </label>
          <label className="block">
            <span className="text-xs text-slate-500 dark:text-slate-400">Academic Year</span>
            <input
              type="text"
              value={profile.academicYear}
              onChange={(e) => saveField({ academicYear: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#1B2033] px-3 py-2 text-sm"
            />
          </label>
          <label className="block">
            <span className="text-xs text-slate-500 dark:text-slate-400">Education Board</span>
            <select
              value={profile.board}
              onChange={(e) => saveField({ board: e.target.value as EducationBoard })}
              className="mt-1 w-full rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#1B2033] px-3 py-2 text-sm"
            >
              {BOARDS.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-xs text-slate-500 dark:text-slate-400">Academic Group</span>
            <select
              value={profile.group}
              onChange={(e) => saveField({ group: e.target.value as AcademicGroup })}
              className="mt-1 w-full rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#1B2033] px-3 py-2 text-sm"
            >
              <option value="Science">Science</option>
              <option value="Humanities">Humanities</option>
              <option value="Business Studies">Business Studies</option>
            </select>
          </label>
          <label className="block">
            <span className="text-xs text-slate-500 dark:text-slate-400">Optional (4th) Subject</span>
            <select
              value={subjects.find((s) => s.isOptional)?.id ?? ''}
              onChange={(e) => handleSetOptionalSubject(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#1B2033] px-3 py-2 text-sm"
            >
              <option value="">None / Undecided</option>
              {subjects.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-xs text-slate-500 dark:text-slate-400">HSC Exam Target Date</span>
            <input
              type="date"
              value={profile.examDate}
              onChange={(e) => saveField({ examDate: e.target.value })}
              className="mt-1 w-full rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#1B2033] px-3 py-2 text-sm"
            />
          </label>
          <label className="block">
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Daily Study Goal ({(profile.dailyGoalMinutes / 60).toFixed(1)}h)
            </span>
            <input
              type="number"
              min={30}
              max={720}
              step={15}
              value={profile.dailyGoalMinutes}
              onChange={(e) => saveField({ dailyGoalMinutes: Number(e.target.value) })}
              className="mt-1 w-full rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#1B2033] px-3 py-2 text-sm font-mono-tabular"
            />
          </label>
          <label className="block">
            <span className="text-xs text-slate-500 dark:text-slate-400">Preferred Study Schedule</span>
            <select
              value={profile.preferredSchedule}
              onChange={(e) =>
                saveField({ preferredSchedule: e.target.value as UserProfile['preferredSchedule'] })
              }
              className="mt-1 w-full rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#1B2033] px-3 py-2 text-sm"
            >
              {['Morning', 'Afternoon', 'Evening', 'Night Owl', 'Flexible'].map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </label>
        </div>
      </section>

      {/* Theme & Gamification */}
      <section className="rounded-2xl border border-slate-200 dark:border-white/8 bg-white dark:bg-[#141827] p-6 space-y-4">
        <h2 className="font-display text-base font-semibold">Appearance & Experience</h2>
        <div>
          <span className="text-xs text-slate-500 dark:text-slate-400">Theme</span>
          <div className="mt-2 grid grid-cols-3 gap-2.5 max-w-md">
            {(['dark', 'light', 'system'] as ThemePreference[]).map((t) => (
              <button
                key={t}
                onClick={() => saveField({ theme: t })}
                className={`py-2 rounded-xl border text-xs font-medium capitalize ${
                  profile.theme === t
                    ? 'border-violet-500 bg-violet-500/12 text-violet-600 dark:text-violet-300'
                    : 'border-slate-200 dark:border-white/10'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <label className="flex items-center justify-between pt-2">
          <div>
            <div className="text-sm font-medium">Enable Achievements & XP</div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Optional milestone badges and XP progression.
            </div>
          </div>
          <input
            type="checkbox"
            checked={profile.gamificationEnabled}
            onChange={(e) => saveField({ gamificationEnabled: e.target.checked })}
            className="w-5 h-5 accent-violet-600"
          />
        </label>
      </section>

      {/* Notifications */}
      <section className="rounded-2xl border border-slate-200 dark:border-white/8 bg-white dark:bg-[#141827] p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-violet-500" />
            <h2 className="font-display text-base font-semibold">Notifications & Reminders</h2>
          </div>
          <button
            onClick={handleRequestNotifications}
            className="px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-medium hover:bg-slate-100 dark:hover:bg-white/5"
          >
            {permState === 'granted' ? 'Permission Granted' : 'Request Permission'}
          </button>
        </div>

        {permState === 'denied' && (
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-700 dark:text-amber-300">
            Notification permission is currently blocked. On Chrome/Desktop click the site lock icon in the address bar and allow Notifications; on Android open System Settings &rarr; Apps &rarr; HSC Study OS &rarr; Notifications.
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          {(
            [
              { key: 'dailyStudyReminder', label: 'Daily Study Reminder' },
              { key: 'studySessionReminder', label: 'Study Session Completion Alert' },
              { key: 'revisionReminder', label: 'Revision Reminder' },
              { key: 'examCountdownReminder', label: 'Exam Countdown Reminder' },
              { key: 'unfinishedTaskReminder', label: 'Unfinished Task Reminder' },
              { key: 'dailyGoalReminder', label: 'Daily Goal Reminder' },
              { key: 'streakReminder', label: 'Streak Reminder' },
            ] as const
          ).map((item) => (
            <label key={item.key} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-[#1B2033]">
              <span className="text-xs font-medium">{item.label}</span>
              <input
                type="checkbox"
                checked={profile.notificationPrefs[item.key]}
                onChange={(e) =>
                  saveField({
                    notificationPrefs: {
                      ...profile.notificationPrefs,
                      [item.key]: e.target.checked,
                    },
                  })
                }
                className="accent-violet-600"
              />
            </label>
          ))}
        </div>

        <label className="inline-flex items-center gap-3 text-xs">
          <span className="text-slate-500">Daily Reminder Time:</span>
          <input
            type="time"
            value={profile.notificationPrefs.dailyStudyTime}
            onChange={(e) =>
              saveField({
                notificationPrefs: { ...profile.notificationPrefs, dailyStudyTime: e.target.value },
              })
            }
            className="rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#1B2033] px-2.5 py-1.5"
          />
        </label>
      </section>

      {/* Timer & Revision Settings */}
      <section className="rounded-2xl border border-slate-200 dark:border-white/8 bg-white dark:bg-[#141827] p-6 space-y-4">
        <h2 className="font-display text-base font-semibold">Timer & Revision Settings</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <label className="block">
            <span className="text-xs text-slate-500">Pomodoro Focus (m)</span>
            <input
              type="number"
              min={5}
              max={120}
              value={profile.timerSettings.pomodoroFocusMinutes}
              onChange={(e) =>
                saveField({
                  timerSettings: { ...profile.timerSettings, pomodoroFocusMinutes: Number(e.target.value) },
                })
              }
              className="mt-1 w-full rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#1B2033] px-3 py-2 text-xs font-mono-tabular"
            />
          </label>
          <label className="block">
            <span className="text-xs text-slate-500">Deep Focus (m)</span>
            <input
              type="number"
              min={10}
              max={180}
              value={profile.timerSettings.longFocusMinutes}
              onChange={(e) =>
                saveField({
                  timerSettings: { ...profile.timerSettings, longFocusMinutes: Number(e.target.value) },
                })
              }
              className="mt-1 w-full rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#1B2033] px-3 py-2 text-xs font-mono-tabular"
            />
          </label>
          <label className="block">
            <span className="text-xs text-slate-500">Custom Default (m)</span>
            <input
              type="number"
              min={5}
              max={240}
              value={profile.timerSettings.customFocusMinutes}
              onChange={(e) =>
                saveField({
                  timerSettings: { ...profile.timerSettings, customFocusMinutes: Number(e.target.value) },
                })
              }
              className="mt-1 w-full rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#1B2033] px-3 py-2 text-xs font-mono-tabular"
            />
          </label>
          <label className="flex items-center gap-2 pt-5 text-xs">
            <input
              type="checkbox"
              checked={profile.autoScheduleRevisions}
              onChange={(e) => saveField({ autoScheduleRevisions: e.target.checked })}
              className="accent-violet-600"
            />
            <span>Auto-schedule revisions</span>
          </label>
        </div>
      </section>

      {/* Data Backup, Export, Sample Data & Reset */}
      <section className="rounded-2xl border border-slate-200 dark:border-white/8 bg-white dark:bg-[#141827] p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Database className="w-4 h-4 text-sky-500" />
          <h2 className="font-display text-base font-semibold">Offline Storage, Backup & Reset</h2>
        </div>

        <input ref={importRef} type="file" accept="application/json" onChange={handleImportJson} className="hidden" />

        <div className="flex flex-wrap gap-2.5">
          <button
            onClick={handleExportJson}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-medium"
          >
            <Download className="w-4 h-4" />
            <span>Export All Data (JSON)</span>
          </button>
          <button
            onClick={() => importRef.current?.click()}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-medium hover:bg-slate-100 dark:hover:bg-white/5"
          >
            <Upload className="w-4 h-4" />
            <span>Import Backup (JSON)</span>
          </button>
          <button
            onClick={handleExportCsv}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-medium hover:bg-slate-100 dark:hover:bg-white/5"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Export Stats (CSV)</span>
          </button>
        </div>

        <div className="pt-3 border-t border-slate-100 dark:border-white/8 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {profile.isDemoMode ? (
              <button
                onClick={clearSampleData}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-amber-500/40 text-amber-600 dark:text-amber-400 text-xs font-medium"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Remove Sample Data</span>
              </button>
            ) : (
              <button
                onClick={loadSampleData}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-medium"
              >
                <span>Load Sample Demonstration Data</span>
              </button>
            )}
          </div>

          <button
            onClick={() => setConfirmResetOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-rose-500/30 text-rose-500 text-xs font-medium hover:bg-rose-500/10"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear All Data</span>
          </button>
        </div>
      </section>

      {/* Optional Cloud Sync */}
      <section className="rounded-2xl border border-slate-200 dark:border-white/8 bg-white dark:bg-[#141827] p-6 space-y-3">
        <div className="flex items-center gap-2">
          <Cloud className="w-4 h-4 text-indigo-500" />
          <h2 className="font-display text-base font-semibold">Optional Cloud Sync (Future-Ready)</h2>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          HSC Study OS works 100% offline without any server. If you optionally deploy your own Supabase project, enter your Project URL and Public Anon Key below (never enter a service_role key).
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="url"
            value={cloudUrl}
            onChange={(e) => setCloudUrl(e.target.value)}
            placeholder="https://your-project.supabase.co"
            className="rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#1B2033] px-3 py-2 text-xs"
          />
          <input
            type="text"
            value={cloudKey}
            onChange={(e) => setCloudKey(e.target.value)}
            placeholder="Public anon key"
            className="rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#1B2033] px-3 py-2 text-xs"
          />
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleSaveCloud}
            className="px-4 py-2 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-medium hover:bg-slate-100 dark:hover:bg-white/5"
          >
            Test & Save Cloud Config
          </button>
          {cloudTestMsg && <span className="text-xs text-slate-500">{cloudTestMsg}</span>}
        </div>
      </section>

      {/* Creator & Legal Links */}
      <section className="rounded-2xl border border-slate-200 dark:border-white/8 bg-white dark:bg-[#141827] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs text-slate-500 dark:text-slate-400">Created by</div>
          <div className="font-display text-sm font-semibold text-slate-900 dark:text-white mt-0.5">
            Risat Adnan
          </div>
        </div>
        <a
          href="https://www.facebook.com/risatadnan24/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-medium hover:bg-slate-100 dark:hover:bg-white/5 self-start sm:self-auto"
        >
          <span>Creator Profile (Facebook)</span>
        </a>
      </section>

      {/* About & Privacy Links */}
      <div className="flex flex-wrap items-center gap-6 text-xs text-slate-500 dark:text-slate-400 pb-4">
        <Link to="/about" className="hover:text-slate-900 dark:hover:text-white underline">
          About HSC Study OS
        </Link>
        <Link to="/privacy" className="hover:text-slate-900 dark:hover:text-white underline">
          Privacy Policy
        </Link>
        <Link to="/" className="hover:text-slate-900 dark:hover:text-white underline">
          Public Landing Page
        </Link>
      </div>

      {/* Confirm Wipe Modal */}
      {confirmResetOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-sm rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#141827] p-6">
            <h3 className="font-display text-lg font-semibold">Clear All Study Data?</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              This permanently erases all subjects, chapters, notes, sessions, exams, and planner tasks stored on this device. Export a JSON backup first if you want to keep a copy.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                onClick={() => setConfirmResetOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 dark:border-white/10 text-sm"
              >
                Cancel
              </button>
              <button
                onClick={async () => {
                  await resetAllData();
                  setConfirmResetOpen(false);
                  navigate('/onboarding');
                }}
                className="px-4 py-2 rounded-xl bg-rose-600 text-white text-sm font-medium"
              >
                Yes, Clear Everything
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
