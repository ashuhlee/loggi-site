-- Run after waitlist.sql, once the site is signing people up through the Edge Function.
-- From then on, only the function can add addresses, so the Turnstile check cannot be skipped.
revoke execute on function public.join_waitlist(text) from public, anon, authenticated;
grant execute on function public.join_waitlist(text) to service_role;
