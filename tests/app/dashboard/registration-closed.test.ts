import { beforeEach, describe, expect, it, vi } from "vitest";

const mockFrom = vi.hoisted(() => vi.fn());
const mockGetUser = vi.hoisted(() => vi.fn());
const mockRpc = vi.hoisted(() => vi.fn());

vi.mock("@/lib/features", () => ({
  SUBMISSIONS_ENABLED: false,
  REGISTRATION_OPEN: false,
  CHECKPOINT_1_VISIBLE: false,
}));
vi.mock("next/navigation", () => ({ redirect: vi.fn() }));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("resend", () => ({ Resend: vi.fn() }));
vi.mock("@/lib/supabase/server", () => ({
  createClient: vi.fn(async () => ({
    auth: { getUser: mockGetUser },
    from: mockFrom,
    rpc: mockRpc,
  })),
}));

const { createTeam, joinTeam } = await import("@/app/dashboard/actions");

const fd = (o: Record<string, string>) => {
  const f = new FormData();
  for (const [k, v] of Object.entries(o)) f.set(k, v);
  return f;
};

beforeEach(() => vi.clearAllMocks());

describe("registration closed", () => {
  it("createTeam refuses and never touches the database", async () => {
    const res = await createTeam(null, fd({ team_name: "Late Team" }));
    expect(res?.error).toMatch(/registration is closed/i);
    expect(mockGetUser).not.toHaveBeenCalled();
    expect(mockFrom).not.toHaveBeenCalled();
  });

  it("joinTeam refuses and never calls join_team", async () => {
    const res = await joinTeam(null, fd({ invite_code: "ABC123" }));
    expect(res?.error).toMatch(/registration is closed/i);
    expect(mockGetUser).not.toHaveBeenCalled();
    expect(mockRpc).not.toHaveBeenCalled();
  });
});
