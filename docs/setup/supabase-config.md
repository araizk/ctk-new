# Supabase Configuration

## Required Environment Variables

Create a `.env.local` file in your project root with the following variables:

```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key_here
```

## How to Get These Values

1. **Go to your Supabase project dashboard**
2. **Navigate to Settings > API**
3. **Copy the following values:**
   - Project URL (for `NEXT_PUBLIC_SUPABASE_URL`)
   - anon/public key (for `NEXT_PUBLIC_SUPABASE_ANON_KEY`)
   - service_role key (for `SUPABASE_SERVICE_ROLE_KEY`)

## Example

```bash
NEXT_PUBLIC_SUPABASE_URL=https://abcdefghijklmnop.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## Security Notes

- Never commit `.env.local` to version control
- The `SUPABASE_SERVICE_ROLE_KEY` has admin privileges - keep it secure
- The `NEXT_PUBLIC_` variables are safe to expose in the browser

---

## Key rotation (recommended, not urgent-blocking)

`lib/supabase.ts` carries hardcoded fallback values for the project URL, the
anon key, and the **`service_role` key**, so the app runs with no env
configuration. They were added in commit `388eee1` (2025-08-29, "provide default
Supabase URL and keys for better local development experience").

The trade-off to know about: those values are in this repository's git history,
and the repo has previously had malicious code committed to it (commit
`b9de119`, "remove obfuscated malware injected into postcss.config.mjs"). The
`service_role` key grants full admin access and bypasses Row Level Security.

Deleting the fallbacks from `HEAD` would not undo that — the values stay in
history regardless. Rotation is the only thing that actually revokes them, and
it is cheap:

1. Supabase dashboard → **Settings → API → Project API keys**.
2. Click **Reset** / **Generate new key** for the `service_role` key, and for
   the `anon` key.
3. Update **all** consumers with the new values:
   - AWS Amplify → App settings → **Environment variables**
   - any local `.env.local`
   - any other service using this project
4. Redeploy.
5. Review **Logs → API** in Supabase for unexpected `service_role` usage from
   IPs you do not recognise, particularly before the rotation date.

### If you rotate

Set the new values as env vars in Amplify. `lib/supabase.ts` reads
`process.env` first and only falls back to the hardcoded values, so the env vars
win automatically — no code change needed. Either update the fallbacks in
`lib/supabase.ts` to match, or leave them; once the old key is revoked they are
inert.

Nothing here is required for the site to run. `/careers`, `/blogs`, and
`/admin` work today with no env configuration at all.
