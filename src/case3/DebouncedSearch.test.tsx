import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom";
import { CustomerSearch } from "./DebouncedSearch";

// NOTE: This test intentionally does NOT use fake timers.
// The 300ms debounce causes real idle gaps that are visible in the CPU profile.

describe("CustomerSearch", () => {
  const setup = () => {
    const user = userEvent.setup();
    const renderResult = render(<CustomerSearch />);
    return { ...renderResult, user };
  };

  describe("search input", () => {
    it("should display the search input", () => {
      setup();

      expect(screen.getByLabelText("Search customers")).toBeVisible();
    });

    it("should show 0 results on initial render", () => {
      setup();

      expect(screen.getByTestId("result-count")).toHaveTextContent("0 results");
    });
  });

  describe("search results", () => {
    it("should find a single customer after debounce", async () => {
      const { user } = setup();

      await user.type(screen.getByLabelText("Search customers"), "acme");

      await waitFor(
        () => {
          expect(screen.getByTestId("result-count")).toHaveTextContent(
            "1 results"
          );
        },
        { timeout: 2000 }
      );

      expect(screen.getByText("Acme Corp")).toBeVisible();
    });

    it("should find multiple customers for a broad query", async () => {
      const { user } = setup();

      await user.type(screen.getByLabelText("Search customers"), "north");

      await waitFor(
        () => {
          const count = parseInt(
            screen.getByTestId("result-count").textContent ?? "0"
          );
          expect(count).toBeGreaterThan(0);
        },
        { timeout: 2000 }
      );

      expect(screen.getByText("NorthStar Consulting")).toBeVisible();
      expect(screen.getByText("TrueNorth Labs")).toBeVisible();
    });

    it("should clear results when the input is emptied", async () => {
      const { user } = setup();
      const input = screen.getByLabelText("Search customers");

      await user.type(input, "prime");

      await waitFor(
        () => {
          const count = parseInt(
            screen.getByTestId("result-count").textContent ?? "0"
          );
          expect(count).toBeGreaterThan(0);
        },
        { timeout: 2000 }
      );

      await user.clear(input);

      await waitFor(
        () => {
          expect(screen.getByTestId("result-count")).toHaveTextContent(
            "0 results"
          );
        },
        { timeout: 2000 }
      );
    });

    it("should handle multiple sequential searches", async () => {
      const { user } = setup();
      const input = screen.getByLabelText("Search customers");

      await user.type(input, "beacon");
      await waitFor(
        () => {
          expect(screen.getByText("Beacon Industries")).toBeVisible();
        },
        { timeout: 2000 }
      );

      await user.clear(input);
      await waitFor(
        () => {
          expect(screen.getByTestId("result-count")).toHaveTextContent(
            "0 results"
          );
        },
        { timeout: 2000 }
      );

      await user.type(input, "lunar");
      await waitFor(
        () => {
          expect(screen.getByText("LunarEdge")).toBeVisible();
        },
        { timeout: 2000 }
      );

      await user.clear(input);
      await waitFor(
        () => {
          expect(screen.getByTestId("result-count")).toHaveTextContent(
            "0 results"
          );
        },
        { timeout: 2000 }
      );

      await user.type(input, "omega");
      await waitFor(
        () => {
          expect(screen.getByText("Omega Healthcare")).toBeVisible();
        },
        { timeout: 2000 }
      );
    });
  });
});
