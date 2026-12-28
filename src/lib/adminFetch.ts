import { supabase } from "./supabase";

/**
 * Wraps fetch with the current Supabase access token in the Authorization header.
 * Use this for all /api/admin/* calls from the admin panel.
 * Throws on an error response, so callers can't mistake a failure for success.
 */
export async function adminFetch(url: string, options: RequestInit = {}): Promise<Response> {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token ?? "";

  const res = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers ?? {}),
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) throw new Error(`${options.method ?? "GET"} ${url} failed (${res.status})`);
  return res;
}
