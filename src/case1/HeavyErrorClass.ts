// This error class unnecessarily imports heavy libraries just to format
// an error message — a classic heavy import anti-pattern.
import _ from "lodash";
import moment from "moment";
import { create, all } from "mathjs";

// Instantiating mathjs with all modules — this is extremely expensive at import time
const math = create(all);

export class PaymentError extends Error {
  public readonly timestamp: string;
  public readonly formattedMessage: string;

  constructor(message: string) {
    super(message);
    this.name = "PaymentError";
    // Using moment just to get a timestamp
    this.timestamp = moment().format("YYYY-MM-DD HH:mm:ss");
    // Using lodash just to capitalize the message
    this.formattedMessage = _.capitalize(message);
    // Using mathjs just to round... nothing. But it's loaded.
    void math.pi;
  }
}
