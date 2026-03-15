import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom";
import { PaymentForm } from "./ErrorDisplay";

describe("PaymentForm", () => {
  const setup = () => {
    const user = userEvent.setup();
    const renderResult = render(<PaymentForm />);
    return { ...renderResult, user };
  };

  describe("form", () => {
    it("should display the amount input and submit button", () => {
      setup();

      expect(screen.getByRole("heading", { name: "Send Payment" })).toBeVisible();
      expect(screen.getByLabelText("Amount ($)")).toBeVisible();
      expect(screen.getByRole("button", { name: "Send" })).toBeVisible();
    });

    it("should not display any error on initial render", () => {
      setup();

      expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    });
  });

  describe("send button", () => {
    it("should show a validation error when submitting an empty amount", async () => {
      const { user } = setup();

      await user.click(screen.getByRole("button", { name: "Send" }));

      expect(screen.getByTestId("error-name")).toHaveTextContent("PaymentError");
      expect(screen.getByTestId("error-message")).toHaveTextContent(
        "Please enter a valid amount"
      );
      expect(screen.getByTestId("error-timestamp")).toBeVisible();
    });

    it("should show a validation error when submitting a negative amount", async () => {
      const { user } = setup();

      await user.clear(screen.getByLabelText("Amount ($)"));
      await user.type(screen.getByLabelText("Amount ($)"), "-50");
      await user.click(screen.getByRole("button", { name: "Send" }));

      expect(screen.getByRole("alert")).toBeVisible();
      expect(screen.getByTestId("error-message")).toHaveTextContent(
        "Please enter a valid amount"
      );
    });

    it("should show a validation error when amount exceeds the limit", async () => {
      const { user } = setup();

      await user.clear(screen.getByLabelText("Amount ($)"));
      await user.type(screen.getByLabelText("Amount ($)"), "50000");
      await user.click(screen.getByRole("button", { name: "Send" }));

      expect(screen.getByTestId("error-message")).toHaveTextContent(
        "Amount exceeds maximum limit of 10,000"
      );
    });

    it("should show a success message when submitting a valid amount", async () => {
      const { user } = setup();

      await user.clear(screen.getByLabelText("Amount ($)"));
      await user.type(screen.getByLabelText("Amount ($)"), "100");
      await user.click(screen.getByRole("button", { name: "Send" }));

      expect(screen.queryByRole("alert")).not.toBeInTheDocument();
      expect(screen.getByTestId("success")).toHaveTextContent("Payment sent!");
    });

    it("should clear a previous error after a valid submission", async () => {
      const { user } = setup();

      // Submit invalid
      await user.click(screen.getByRole("button", { name: "Send" }));
      expect(screen.getByRole("alert")).toBeVisible();

      // Submit valid
      await user.type(screen.getByLabelText("Amount ($)"), "250");
      await user.click(screen.getByRole("button", { name: "Send" }));

      expect(screen.queryByRole("alert")).not.toBeInTheDocument();
      expect(screen.getByTestId("success")).toBeVisible();
    });
  });
});
