// ================================================================
// Wings Fly Academy - Client Deployment Credentials
// Generated : 2026-07-11
// Customer  : Safa Academy  |  Code: S001  |  Package: Pro  |  Type: school
// ================================================================
//
// This file is loaded AFTER supabase-secrets.stub.js in all HTML files.
//    It unconditionally sets window.WFA_SUPABASE_SECRETS with client-specific
//    credentials, overriding the empty stub. Object.freeze() prevents any
//    further runtime modification.
//
// Do NOT commit this file to a public repo.
// ================================================================

window.WFA_SUPABASE_SECRETS = {
  url:          "https://tgeqspnhlxgxlrusqbbr.supabase.co",
  anonKey:      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRnZXFzcG5obHhneGxydXNxYmJyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM3NzQyMTksImV4cCI6MjA5OTM1MDIxOX0.FRY1AOMIm65rmYUhuXqS_0gnQt28Dx2CCb1DjA9SjF0",
  customerCode: "S001",
  package:      "Pro",
  institutionType: "school",
  deployedAt:   "2026-07-11",
  siteUrl:      "https://shakibapon1234-maker.github.io/Safa-Academy/",
};

// Freeze to prevent SecureStorage or any runtime code from overriding client creds
Object.freeze(window.WFA_SUPABASE_SECRETS);
