// A lightweight error class that does the same thing without heavy dependencies.
export class PaymentErrorLight extends Error {
  public readonly timestamp: string;
  public readonly formattedMessage: string;

  constructor(message: string) {
    super(message);
    this.name = "PaymentError";
    this.timestamp = new Date().toISOString();
    this.formattedMessage =
      message.charAt(0).toUpperCase() + message.slice(1).toLowerCase();
  }
}
