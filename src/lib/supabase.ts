import { createClient } from '@supabase/supabase-js';

export function normalizeSupabaseUrl(rawUrl?: string | null): string {
  const cleaned = (rawUrl || '').trim().replace(/^["']|["']$/g, '').trim();
  if (!cleaned) return '';
  try {
    const parsed = new URL(cleaned);
    const cleanPath = parsed.pathname
      .replace(/\/(rest|auth|storage|graphql|realtime)(\/v1)?(\/.*)?$/i, '')
      .replace(/\/+$/, '');
    return `${parsed.origin}${cleanPath}`;
  } catch {
    return cleaned
      .replace(/\/(rest|auth|storage|graphql|realtime)(\/v1)?(\/.*)?$/i, '')
      .replace(/\/+$/, '');
  }
}

const supabaseUrl = normalizeSupabaseUrl(
  import.meta.env.PUBLIC_SUPABASE_URL ||
  (import.meta.env as any).SUPABASE_URL ||
  ''
);

const supabaseAnonKey = (
  import.meta.env.PUBLIC_SUPABASE_ANON_KEY ||
  (import.meta.env as any).SUPABASE_ANON_KEY ||
  ''
).trim().replace(/^["']|["']$/g, '').trim();

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
  supabaseAnonKey &&
  (supabaseUrl.startsWith('https://') || supabaseUrl.startsWith('http://localhost')) &&
  !supabaseUrl.includes('tu-proyecto') &&
  !supabaseAnonKey.includes('tu-anon-public-key')
);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;
