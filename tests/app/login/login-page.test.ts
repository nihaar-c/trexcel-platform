import { describe, expect, it, vi } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

vi.mock("@/lib/features", () => ({ REGISTRATION_OPEN: false }));
vi.mock("@/lib/supabase/client", () => ({ createClient: vi.fn() }));

const { default: LoginPage } = await import("@/app/login/page");

describe("LoginPage — registration closed", () => {
  const html = renderToStaticMarkup(createElement(LoginPage));

  it("still offers log in and password reset", () => {
    expect(html).toContain("Log In");
    expect(html).toContain("Forgot your password?");
  });

  it("has no Sign Up button and says registration is closed", () => {
    expect(html).not.toContain("Sign Up");
    expect(html).toContain("Registration is closed");
  });
});
