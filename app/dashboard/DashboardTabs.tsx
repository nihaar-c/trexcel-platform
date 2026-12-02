"use client";

import { useState, useActionState } from "react";
import TeamSetup from "./TeamSetup";
import ProfileForm from "./ProfileForm";
import CompetitionOverview from "./CompetitionOverview";
import WaiverTab from "./WaiverTab";
import HelpTab from "./HelpTab";
import CheckpointTab from "./CheckpointTab";
import { saveMentorRequest } from "./actions";
import { CHECKPOINT_1_VISIBLE, REGISTRATION_OPEN } from "@/lib/features";

type Profile = { role: string | null; team_id: string | null } | null;

type Team = {
  team_name: string;
  invite_code: string | null;
  count: number | null;
} | null;

type StudentDetails = {
  first_name: string | null;
  last_name: string | null;
  phone: string | null;
  gender: string | null;
  race: string | null;
  school_name: string | null;
  student_id: string | null;
  parent_first_name: string | null;
  parent_last_name: string | null;
  parent_email: string | null;
  parent_phone: string | null;
  address: string | null;
  city: string | null;
  state: string | null;
  zip_code: string | null;
  avatar_url: string | null;
} | null;

type Waiver = {
  student_full_name: string | null;
  parent_name: string | null;
  parent_phone: string | null;
  parent_email: string | null;
  parent_signature: string | null;
  student_signature: string | null;
  signed_date: string | null;
  media_consent: boolean | null;
  agreed: boolean | null;
  file_url: string | null;
  completed_at: string | null;
} | null;

type Props = {
  email: string;
  userId: string;
  profile: Profile;
  team: Team;
  studentDetails: StudentDetails;
  waiver: Waiver;
  checkpointsDone: number[];
  profileComplete: boolean;
  waiverComplete: boolean;
};

type StudentTab = "overview" | "team" | "profile" | "waiver" | "mentor_request" | "help" | "checkpoint_1" | "checkpoint_2";
type MentorTab = "overview" | "team";

const ALL_STUDENT_TABS: { id: StudentTab; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "team", label: "Team" },
  { id: "profile", label: "Info" },
  { id: "waiver", label: "Waivers" },
  { id: "checkpoint_1", label: "Checkpoint 1" },
  { id: "checkpoint_2", label: "Checkpoint 2" },
  { id: "mentor_request", label: "Request Mentor" },
  { id: "help", label: "Help" },
];

const STUDENT_TABS = ALL_STUDENT_TABS.filter(
  (t) => t.id !== "checkpoint_1" || CHECKPOINT_1_VISIBLE,
);

const MENTOR_TABS: { id: MentorTab; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "team", label: "Team" },
];

function TeamView({ team, readOnly }: { team: Team; readOnly: boolean }) {
  if (!team) {
    if (readOnly) {
      return <p className="text-sm text-zinc-500 dark:text-zinc-400">No team yet.</p>;
    }
    if (!REGISTRATION_OPEN) {
      return (
        <div className="rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3 dark:border-zinc-700 dark:bg-zinc-950">
          <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
            Registration is closed
          </h2>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Team registration has ended, so new teams can no longer be created or joined.
            Contact the organizers if you think this is a mistake.
          </p>
        </div>
      );
    }
    return <TeamSetup />;
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
          {team.team_name}
        </h2>
        <p className="mt-0.5 text-sm text-zinc-500 dark:text-zinc-400">
          {team.count ?? 1} / 3 members
        </p>
      </div>
      {!readOnly && (
        <div className="rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3 dark:border-zinc-700 dark:bg-zinc-950">
          <p className="text-xs font-medium tracking-widest text-zinc-400 uppercase dark:text-zinc-500">
            Invite code
          </p>
          <p className="mt-1 font-mono text-2xl font-semibold tracking-widest text-zinc-900 dark:text-zinc-50">
            {team.invite_code}
          </p>
          <p className="mt-1 text-xs text-zinc-400 dark:text-zinc-500">
            Share this with your teammates
          </p>
        </div>
      )}
    </div>
  );
}

function MentorRequestTab() {
  const [state, formAction, isPending] = useActionState(saveMentorRequest, null);

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
          Request a Mentor
        </h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Describe what kind of support or guidance you&apos;re looking for. An admin will review your request and connect you with a mentor.
        </p>
      </div>

      {state?.error && (
        <div
          role="alert"
          className="rounded-md border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-400"
        >
          {state.error}
        </div>
      )}

      {state?.success && (
        <div
          role="status"
          className="rounded-md border border-green-300 bg-green-50 px-4 py-3 text-sm text-green-700 dark:border-green-800 dark:bg-green-950 dark:text-green-400"
        >
          Your mentor request has been saved.
        </div>
      )}

      <form action={formAction} className="flex flex-col gap-3">
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            What assistance are you looking for?
          </span>
          <textarea
            name="memo"
            rows={5}
            maxLength={1000}
            placeholder="e.g. Help with structuring our STEM presentation, feedback on our research approach, guidance on the art category theme..."
            className="rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
          />
        </label>
        <button
          type="submit"
          disabled={isPending}
          className="self-start rounded-md bg-brand-dark px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-dark-hover disabled:opacity-50"
        >
          {isPending ? "Saving…" : "Submit Request"}
        </button>
      </form>
    </div>
  );
}

export default function DashboardTabs({
  email,
  userId,
  profile,
  team,
  studentDetails,
  waiver,
  checkpointsDone,
  profileComplete,
  waiverComplete,
}: Props) {
  const role = profile?.role ?? "student";
  const isStudent = role === "student" || !profile?.role;
  const isMentor = role === "mentor";

  const [studentTab, setStudentTab] = useState<StudentTab>("team");
  const [mentorTab, setMentorTab] = useState<MentorTab>("team");

  const firstName = studentDetails?.first_name ?? null;

  const tabClass = (active: boolean) =>
    `flex-1 rounded-md py-1.5 text-sm font-medium text-center transition-colors ${
      active
        ? "bg-brand-dark text-white"
        : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
    }`;

  return (
    <main className="flex w-full max-w-4xl flex-col rounded-xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <p className="mb-1 text-sm font-medium tracking-widest text-brand-dark uppercase dark:text-brand-gold">
        TrExcel 2026-2027
      </p>
      <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
        {firstName ? `Welcome back, ${firstName}` : "Welcome back"}
      </h1>
      <div className="mt-1 flex items-center gap-2">
        <p className="text-sm text-zinc-500 dark:text-zinc-400">{email}</p>
        {isMentor && (
          <span className="inline-flex items-center rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800 dark:bg-amber-900/30 dark:text-amber-400">
            Mentor
          </span>
        )}
      </div>

      {isStudent && (
        <>
          <div className="mt-6 flex rounded-lg border border-zinc-200 p-1 dark:border-zinc-700">
            {STUDENT_TABS.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                onClick={() => setStudentTab(id)}
                className={tabClass(studentTab === id)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="mt-6">
            {studentTab === "overview" && <CompetitionOverview />}
            {studentTab === "team" && <TeamView team={team} readOnly={false} />}
            {studentTab === "profile" && (
              <ProfileForm details={studentDetails} userId={userId} />
            )}
            {studentTab === "waiver" && (
              <WaiverTab waiver={waiver} userId={userId} />
            )}
            {studentTab === "checkpoint_1" && CHECKPOINT_1_VISIBLE && (
              <CheckpointTab
                checkpoint={1}
                hasTeam={!!profile?.team_id}
                confirmed={checkpointsDone.includes(1)}
                profileComplete={profileComplete}
                waiverComplete={waiverComplete}
                onNavigate={setStudentTab}
              />
            )}
            {studentTab === "checkpoint_2" && (
              <CheckpointTab
                checkpoint={2}
                hasTeam={!!profile?.team_id}
                confirmed={checkpointsDone.includes(2)}
                profileComplete={profileComplete}
                waiverComplete={waiverComplete}
                onNavigate={setStudentTab}
              />
            )}
            {studentTab === "mentor_request" && <MentorRequestTab />}
            {studentTab === "help" && <HelpTab />}
          </div>
        </>
      )}

      {isMentor && (
        <>
          <div className="mt-6 flex rounded-lg border border-zinc-200 p-1 dark:border-zinc-700">
            {MENTOR_TABS.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                onClick={() => setMentorTab(id)}
                className={tabClass(mentorTab === id)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="mt-6">
            {mentorTab === "overview" && <CompetitionOverview />}
            {mentorTab === "team" && <TeamView team={team} readOnly={true} />}
          </div>
        </>
      )}

      {!isStudent && !isMentor && (
        <p className="mt-4 text-sm text-zinc-500 dark:text-zinc-400">
          Role:{" "}
          <span className="font-medium capitalize text-zinc-700 dark:text-zinc-300">
            {profile?.role}
          </span>
        </p>
      )}
    </main>
  );
}
