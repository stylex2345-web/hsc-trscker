# HSC Study OS

**Tagline:** Plan smarter. Study consistently. Achieve your goal.

HSC Study OS is an offline-first academic productivity workspace built for Higher Secondary Certificate (HSC) students in Bangladesh across **Science**, **Humanities**, and **Business Studies**. A single shared React + TypeScript + Vite + Tailwind CSS codebase powers the **Website**, **Installable PWA**, and **Capacitor Android Application (`com.hscstudyos.tracker`)**.

---

## Key Capabilities

- **10-Step Onboarding**: Academic year (`HSC 2026`–`2029` or custom), all Bangladesh Education Boards, group selection, subjects, 4th optional subject, daily study goal, preferred schedule, exam countdown, and theme/notification preferences — without forced registration.
- **Complete HSC Subject & Syllabus System**: Covers Compulsory (Bangla 1st/2nd, English 1st/2nd, ICT), Science, Business Studies, and Humanities subjects. Pre-loaded chapters are clearly labeled as **Editable Sample HSC Syllabus** and support adding, renaming, deleting, reordering, topics/subtopics, JSON import/export, and custom subjects.
- **Chapter Tracking**: 8 customizable tasks per chapter, reading/lecture/notes/MCQ/CQ/test/revision stage tracking, understanding & difficulty ratings, offline rich notes, formulas, definitions, bookmarks, resources, test history, and subtle completion celebration.
- **Smart Study Planner**: Daily, Weekly (drag-and-drop on desktop + mobile reschedule sheet), and Monthly planner with planned vs actual hours and unfinished-task rescheduling.
- **Persistent Study Timer**: Pomodoro 25/5, Deep Focus 50/10, Custom Focus, Countdown, and Stopwatch modes persisted via timestamps in IndexedDB + LocalStorage so backgrounding or reloads never lose elapsed time.
- **Spaced Revision Center**: Automatic 1, 3, 7, 15, and 30-day (or customizable) revision scheduling with overdue prioritization.
- **Exams & Weak Chapters**: MCQ, CQ, Chapter Test, Model Test, Full Test, Practical, and Mock Exam logging with Bangladesh HSC grading (`A+` to `F`), Recharts trends, and automatic weak-chapter priority scoring.
- **Analytics, Notes Center, Calendar & Optional Achievements**: Date-filtered study metrics calculated strictly from saved IndexedDB records.

---

## Local Development (Website & PWA)

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Production Build & Type Check

```bash
npm run lint
npm run build
```

---

## Android APK Generation (Capacitor)

The Capacitor Android project lives in `/android` with package ID `com.hscstudyos.tracker`.

### Sync Web Build to Android

```bash
npm run build
npx cap sync android
```

### Open in Android Studio & Build Debug APK

1. Open the Android project:
   ```bash
   npx cap open android
   ```
2. Wait for Gradle sync to finish in Android Studio.
3. From the top menu, select **Build &rarr; Build Bundle(s) / APK(s) &rarr; Build APK(s)**.
4. Locate the generated APK at:
   `android/app/build/outputs/apk/debug/app-debug.apk`

### Command-Line Debug APK (with Android SDK & JDK 17+ installed)

```bash
cd android
./gradlew assembleDebug
```

> **Environment Note:** If Java/Android SDK is not installed on the build host, the web bundle and synced `android/` Capacitor project are ready to open and build directly in Android Studio on your local machine.

---

## Offline Storage & Backups

- **IndexedDB (`hsc-study-os-db`, schema v1)** stores all student data locally across 10 object stores (`profile`, `subjects`, `chapters`, `tasks`, `sessions`, `revisions`, `exams`, `events`, `achievements`, `meta`).
- **LocalStorage / Capacitor Preferences** stores lightweight theme preference and active timer crash-recovery state.
- **Backups**: Export/Import complete JSON backups (15MB safety limit, strict schema validation) and CSV study statistics from **Settings**.

---

## Optional Cloud Sync (Disabled by Default)

HSC Study OS operates 100% offline with zero backend dependencies. To optionally enable personal cloud backup sync with your own Supabase project:

1. Create a table in Supabase SQL Editor:
   ```sql
   create table public.hsc_study_backups (
     user_id uuid primary key references auth.users(id) on delete cascade,
     payload jsonb not null,
     updated_at timestamptz not null default now()
   );
   alter table public.hsc_study_backups enable row level security;
   create policy "Users manage own backup" on public.hsc_study_backups
     for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
   ```
2. In **Settings &rarr; Optional Cloud Sync**, enter your Supabase Project URL and Public **Anon** Key (never enter a `service_role` key).
