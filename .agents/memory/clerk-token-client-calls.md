---
name: Clerk token on protected client calls
description: How the frontend must send the Clerk session token to requireAuth endpoints, including the FormData exception.
---
When an endpoint is guarded by `requireAuth` (verifies a Clerk JWT from the `Authorization: Bearer` header), every client-side call to it must attach the token.

The rule:
- Route JSON requests through `apiRequest` / `apiGet` / the default TanStack query fetcher — these already inject `window.Clerk?.session?.getToken()`.
- Raw `fetch(...)` calls silently omit the token and 401 for signed-in users. This is easy to miss because the UI is gated behind `<SignedIn>`, so it looks logged-in but the request is unauthenticated.

**Why:** After adding Clerk auth, several components still used raw `fetch` (rewrite, passage explanation/discussion, transcribe) and broke for signed-in users.

**How to apply:** When protecting a new endpoint, grep the client for `fetch("/api/...` to that path and convert to `apiRequest`. Exception: multipart/`FormData` requests (e.g. `/api/transcribe`) can't use the JSON helper (it forces `Content-Type: application/json`), so build headers manually: `const t = await window.Clerk?.session?.getToken(); headers.Authorization = 'Bearer ' + t` and let the browser set the FormData content type.
