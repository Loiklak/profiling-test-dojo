import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { TeamRoster } from "./DenseList";

const EXPECTED_MEMBERS = [
  "Alice Martin", "Bob Chen", "Clara Patel", "David Garcia", "Eva Kim",
  "Frank Novak", "Grace Costa", "Henry Berg", "Iris Tanaka", "Jack Osei",
  "Karen Russo", "Leo Larsen", "Mona Moreau", "Nathan Singh", "Olivia Fischer",
  "Paul Alves", "Quinn Sato", "Rosa Diallo", "Sam Johansson", "Tina Park",
  "Uma Hoffman", "Victor Nakamura", "Wendy Silva", "Xavier Torres", "Yara Virtanen",
];

describe("TeamRoster", () => {
  const setup = () => {
    const renderResult = render(<TeamRoster />);
    return { ...renderResult };
  };

  describe("table", () => {
    it("should display the roster heading", () => {
      setup();

      expect(screen.getByRole("heading", { name: "Team Roster" })).toBeVisible();
    });
  });

  describe("profile links", () => {
    it("should display a profile link for each team member", () => {
      setup();

      for (const name of EXPECTED_MEMBERS) {
        const link = screen.getByRole("link", { name });
        expect(link).toBeVisible();
        expect(link).toHaveAttribute("href", expect.stringContaining("/team/"));
      }
    });
  });

  describe("edit buttons", () => {
    it("should display an enabled edit button for each team member", () => {
      setup();

      for (const name of EXPECTED_MEMBERS) {
        const button = screen.getByRole("button", { name: `Edit ${name}` });
        expect(button).toBeVisible();
        expect(button).toBeEnabled();
      }
    });
  });

  describe("remove buttons", () => {
    it("should display an enabled remove button for each team member", () => {
      setup();

      for (const name of EXPECTED_MEMBERS) {
        const button = screen.getByRole("button", { name: `Remove ${name}` });
        expect(button).toBeVisible();
        expect(button).toBeEnabled();
      }
    });
  });

  describe("notes inputs", () => {
    it("should display a notes input with placeholder for each team member", () => {
      setup();

      for (const name of EXPECTED_MEMBERS) {
        const input = screen.getByRole("textbox", { name: `Notes for ${name}` });
        expect(input).toBeVisible();
        expect(input).toHaveAttribute("placeholder", `Add note for ${name}`);
      }
    });
  });

  describe("email links", () => {
    it("should display a mailto link for each team member", () => {
      setup();

      for (const name of EXPECTED_MEMBERS) {
        const [firstName, lastName] = name.split(" ");
        const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@company.com`;
        const link = screen.getByRole("link", { name: email });
        expect(link).toBeVisible();
        expect(link).toHaveAttribute("href", `mailto:${email}`);
      }
    });
  });

  describe("full roster", () => {
    it("should have all interactive elements accessible for each team member", () => {
      setup();

      for (const name of EXPECTED_MEMBERS) {
        expect(screen.getByRole("link", { name })).toBeVisible();
        expect(screen.getByRole("button", { name: `Edit ${name}` })).toBeVisible();
        expect(screen.getByRole("button", { name: `Remove ${name}` })).toBeVisible();
        expect(screen.getByRole("textbox", { name: `Notes for ${name}` })).toBeVisible();
      }
    });
  });
});
