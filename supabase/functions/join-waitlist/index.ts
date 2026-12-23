// Checks the Turnstile token with Cloudflare, then saves the address.
import { createClient } from 'npm:@supabase/supabase-js@2';

const headers = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const reply = (status: number) => new Response(null, { status, headers });

Deno.serve(async (request) => {
  if (request.method === 'OPTIONS') return reply(204);
  if (request.method !== 'POST') return reply(405);

  const secret = Deno.env.get('TURNSTILE_SECRET_KEY');
  if (!secret) return reply(500);

  const body = await request.json().catch(() => null);
  if (typeof body?.email !== 'string' || typeof body?.token !== 'string') return reply(400);

  const check = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: new URLSearchParams({ secret, response: body.token }),
  });
  if (!(await check.json()).success) return reply(403);

  const keys = Deno.env.get('SUPABASE_SECRET_KEYS');
  const adminKey = keys ? JSON.parse(keys).default : Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  const supabase = createClient(Deno.env.get('SUPABASE_URL')!, adminKey!);
  const { error } = await supabase.rpc('join_waitlist', { signup_email: body.email });

  return reply(error ? 500 : 204);
});
