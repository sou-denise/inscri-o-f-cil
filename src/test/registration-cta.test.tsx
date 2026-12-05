import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { RegistrationCTA } from "@/components/registration-cta";
import { FORM_URL } from "@/lib/registration";

// The only route onto the pre-attendance form: every CTA must carry the exact
// Google Forms address the client was given, opened in a new tab.
describe("Registration call to action", () => {
  it("points at the pre-attendance Google Form", () => {
    expect(FORM_URL).toBe(
      "https://docs.google.com/forms/d/e/1FAIpQLSfzTu36OtM18yqnN6957AlZTlKCDFlI8_RGylAJTXvWHkN29A/viewform",
    );

    render(<RegistrationCTA>Solicitar atendimento</RegistrationCTA>);

    const link = screen.getByRole("link", { name: /solicitar atendimento/i });
    expect(link).toHaveAttribute("href", FORM_URL);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link.getAttribute("rel")).toContain("noopener");
  });
});
