import type { SupabaseClient } from "@supabase/supabase-js";
import type { SessionRecord } from "./types";
import { getSessions, markSessionSynced } from "./localStore";

export async function fetchRemoteSessions(supabase: SupabaseClient, userId: string): Promise<SessionRecord[]> {
  const { data, error } = await supabase
    .from("sessions").select("*").eq("user_id", userId)
    .order("completed_at", { ascending: false }).limit(500);
  if (error || !data) return [];
  return data as SessionRecord[];
}

export async function pushSession(supabase: SupabaseClient, userId: string, s: SessionRecord): Promise<boolean> {
  const { error } = await supabase.from("sessions").upsert({
    id: s.id, user_id: userId, routine_id: s.routine_id ?? null, routine_name: s.routine_name,
    color: s.color, style: s.style ?? null, duration_seconds: s.duration_seconds,
    exercise_count: s.exercise_count, total_sets: s.total_sets ?? null,
    total_reps: s.total_reps ?? null, total_volume_kg: s.total_volume_kg ?? null,
    completed_at: s.completed_at,
  });
  return !error;
}

export async function syncPending(supabase: SupabaseClient, userId: string): Promise<void> {
  if (typeof navigator !== "undefined" && !navigator.onLine) return;
  for (const s of getSessions().filter((x) => !x.synced)) {
    if (await pushSession(supabase, userId, s)) markSessionSynced(s.id);
  }
}
