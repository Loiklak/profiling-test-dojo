import _ from "lodash";
import moment from "moment";
import { create, all } from "mathjs";

const math = create(all);

export class PaymentError extends Error {
  public readonly timestamp: string;
  public readonly formattedMessage: string;

  constructor(message: string) {
    super(message);
    this.name = "PaymentError";
    this.timestamp = moment().format("YYYY-MM-DD HH:mm:ss");
    this.formattedMessage = _.capitalize(message);
    void math.pi;
  }
}
