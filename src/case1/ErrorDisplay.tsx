import { useState } from "react";
import { PaymentError } from "./HeavyErrorClass";

export function PaymentForm() {
  const [amount, setAmount] = useState("");
  const [error, setError] = useState<PaymentError | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(false);
    setError(null);

    const value = parseFloat(amount);
    if (isNaN(value) || value <= 0) {
      setError(new PaymentError("please enter a valid amount"));
      return;
    }
    if (value > 10000) {
      setError(new PaymentError("amount exceeds maximum limit of 10,000"));
      return;
    }

    setSuccess(true);
  };

  return (
    <div>
      <h3>Send Payment</h3>
      <form onSubmit={handleSubmit}>
        <label htmlFor="amount">Amount ($)</label>
        <input
          id="amount"
          type="text"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="0.00"
        />
        <button type="submit">Send</button>
      </form>
      {error && (
        <div role="alert">
          <p data-testid="error-name">{error.name}</p>
          <p data-testid="error-message">{error.formattedMessage}</p>
          <p data-testid="error-timestamp">{error.timestamp}</p>
        </div>
      )}
      {success && <p data-testid="success">Payment sent!</p>}
    </div>
  );
}
