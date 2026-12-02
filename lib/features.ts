// Student project-submissions feature (/dashboard/submissions) is preserved but
// disabled for the checkpoint-form workflow. Also kept on git branch `submission`.
export const SUBMISSIONS_ENABLED = false;

// Registration is closed: no new accounts (login page) and no new teams
// (createTeam / joinTeam). Existing accounts and teams are unaffected.
// This is UI + server-action gating only; also turn off "Allow new users to
// sign up" in the Supabase dashboard, since sign-up calls Supabase directly.
export const REGISTRATION_OPEN = false;

// The Checkpoint 1 deadline has passed, so the student tab is hidden.
export const CHECKPOINT_1_VISIBLE = false;
