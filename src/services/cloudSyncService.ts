import { AppBackupPayload, CloudSyncConfig } from '../types';
import { exportAllDataToJson, importBackupFromJson, saveCloudConfig } from '../db/database';

/**
 * Future-ready optional cloud sync client.
 * Disabled by default — HSC Study OS runs 100% offline with IndexedDB.
 * When a student provides their own Supabase project URL and public anon key,
 * this adapter stores encrypted-at-rest JSON snapshots using Supabase Auth + REST.
 * Never stores or accepts service_role keys.
 */
export async function testCloudConnection(config: CloudSyncConfig): Promise<{ ok: boolean; message: string }> {
  if (!config.supabaseUrl.trim() || !config.supabaseAnonKey.trim()) {
    return { ok: false, message: 'Enter both your Supabase Project URL and Public Anon Key.' };
  }
  if (!config.supabaseUrl.startsWith('https://')) {
    return { ok: false, message: 'Supabase URL must start with https://' };
  }
  if (config.supabaseAnonKey.toLowerCase().includes('service_role')) {
    return { ok: false, message: 'Never enter a service_role key in the client app. Use the public anon key only.' };
  }

  try {
    const res = await fetch(`${config.supabaseUrl.replace(/\/$/, '')}/rest/v1/`, {
      headers: {
        apikey: config.supabaseAnonKey,
        Authorization: `Bearer ${config.supabaseAnonKey}`,
      },
    });
    if (res.ok || res.status === 401 || res.status === 404) {
      return { ok: true, message: 'Supabase endpoint reachable. Ready for optional cloud backup sync.' };
    }
    return { ok: false, message: `Endpoint responded with HTTP ${res.status}.` };
  } catch {
    return { ok: false, message: 'Could not reach Supabase endpoint (you may be offline).' };
  }
}

export async function pushCloudSnapshot(
  config: CloudSyncConfig,
  accessToken: string,
  userId: string
): Promise<{ ok: boolean; message: string }> {
  if (!config.enabled || !config.supabaseUrl || !config.supabaseAnonKey) {
    return { ok: false, message: 'Optional cloud sync is not configured.' };
  }

  try {
    const snapshot: AppBackupPayload = await exportAllDataToJson();
    const res = await fetch(`${config.supabaseUrl.replace(/\/$/, '')}/rest/v1/hsc_study_backups`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: config.supabaseAnonKey,
        Authorization: `Bearer ${accessToken}`,
        Prefer: 'resolution=merge-duplicates',
      },
      body: JSON.stringify({
        user_id: userId,
        payload: snapshot,
        updated_at: new Date().toISOString(),
      }),
    });

    if (!res.ok) {
      return { ok: false, message: `Sync failed (HTTP ${res.status}). Local IndexedDB data remains safe.` };
    }

    await saveCloudConfig({ ...config, lastSyncedAt: new Date().toISOString() });
    return { ok: true, message: 'Cloud backup synced successfully.' };
  } catch {
    return { ok: false, message: 'Network unavailable — local data remains intact.' };
  }
}

export async function pullCloudSnapshot(
  config: CloudSyncConfig,
  accessToken: string,
  userId: string
): Promise<{ ok: boolean; message: string }> {
  if (!config.enabled || !config.supabaseUrl || !config.supabaseAnonKey) {
    return { ok: false, message: 'Optional cloud sync is not configured.' };
  }

  try {
    const res = await fetch(
      `${config.supabaseUrl.replace(/\/$/, '')}/rest/v1/hsc_study_backups?user_id=eq.${encodeURIComponent(userId)}&select=payload&limit=1`,
      {
        headers: {
          apikey: config.supabaseAnonKey,
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );

    if (!res.ok) {
      return { ok: false, message: `Pull failed (HTTP ${res.status}).` };
    }

    const rows = (await res.json()) as { payload?: AppBackupPayload }[];
    if (!rows.length || !rows[0].payload) {
      return { ok: false, message: 'No cloud backup found for this account.' };
    }

    await importBackupFromJson(JSON.stringify(rows[0].payload));
    return { ok: true, message: 'Cloud backup restored into local IndexedDB.' };
  } catch {
    return { ok: false, message: 'Could not reach cloud backup server.' };
  }
}
