import { createClient } from "@supabase/supabase-js";
import { env } from "@/app/lib/env";

// Klient z kluczem secret: pełny dostęp, omija RLS. Tylko na serwerze,
// tylko do operacji administracyjnych (usuwanie konta w Auth).
export function createAdminClient() {
  return createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SECRET_KEY, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
