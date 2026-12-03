import { Line, MockHeading } from "./parts";

const PROMOS = [
  ["Get 2% cashback on travel", "#fde7d6"],
  ["Refer a friend, earn £50", "#e3ecff"],
  ["New: Ledgerly Metal card", "#f1e4ff"],
  ["Rate us in the app store", "#def5e8"],
];

/**
 * The two screens of Spot the Violation. `zone(id, label, content)` wraps each part
 * in something you can tap to inspect.
 */
export function SpotSpecimen({ id, zone }) {
  if (id === "basket") {
    return (
      <div className="hl-m">
        {zone(
          "brand",
          "Header",
          <span className="hl-m-top">
            <span>Basket&amp;Co</span>
            <small>Cart (2)</small>
          </span>,
        )}
        <div className="hl-m-pad hl-m-stack">
          {zone(
            "stepper",
            "Step indicator",
            <small>
              Delivery ✓ · Shipping ✓ · <b className="hl-m-strong">Payment</b> · Step 3 of 3
            </small>,
          )}
          <span>
            <MockHeading>Payment</MockHeading>
          </span>
          <span>
            <span className="hl-m-lbl first">Card number</span>
            <span className="hl-m-in">4242 4242 4242 4242</span>
          </span>
          {zone(
            "postcode",
            "Postcode error",
            <>
              <span className="hl-m-lbl first">Billing postcode</span>
              <span className="hl-m-in invalid">SW1A 1A</span>
              <span className="hl-m-err">Invalid input (code 0x13)</span>
            </>,
          )}
          {zone(
            "secure",
            "Security note",
            <small>Secure checkout · card details are encrypted</small>,
          )}
          {zone(
            "summary",
            "Order summary",
            <span className="hl-m-summary">
              <Line left="Linen tote" right="£24.00" />
              <Line left="Enamel mug ×2" right="£30.00" />
              <Line left="Delivery" right="£4.00" />
              <Line left="Total" right="£58.00" className="hl-m-strong" />
            </span>,
          )}
          {zone("pay", "Pay button", <span className="hl-m-b wide">Execute transaction</span>)}
          {zone("remove", "Empty basket button", <span className="hl-m-b wide">Empty basket</span>)}
        </div>
      </div>
    );
  }

  // "ledgerly": a banking payments screen.
  return (
    <div className="hl-m">
      <span className="hl-m-top">
        <span>Ledgerly</span>
        <span>{zone("logout", "Log out", <small className="hl-m-link plain">Log out</small>)}</span>
      </span>
      <div className="hl-m-pad hl-m-stack tight">
        {zone(
          "promos",
          "Promotions",
          <span className="hl-m-promos">
            {PROMOS.map(([text, colour]) => (
              <span key={text} style={{ background: colour }}>
                {text}
              </span>
            ))}
          </span>,
        )}
        {zone(
          "balance",
          "Balance",
          <>
            <small>Everyday account •••• 4821</small>
            <span className="hl-m-balance">£1,240.18</span>
          </>,
        )}
        {zone(
          "send",
          "Send money form",
          <span className="hl-m-box">
            <b className="hl-m-strong">Send money</b>
            <span className="hl-m-lbl">To</span>
            <span className="hl-m-in">Choose a payee</span>
            <span className="hl-m-lbl">Amount</span>
            <span className="hl-m-in">£</span>
            <span className="hl-m-row" style={{ marginTop: 10 }}>
              <span className="hl-m-b">Send</span>
            </span>
          </span>,
        )}
        {zone(
          "ref",
          "Reference field",
          <>
            <span className="hl-m-lbl first">Reference</span>
            <span className="hl-m-in">Enter the 8-digit reference from the previous screen</span>
          </>,
        )}
        {zone(
          "buttons",
          "Three cards with buttons",
          <span className="hl-m-trio">
            <span>
              Nickname<span className="hl-m-b sm">Save</span>
            </span>
            <span>
              Alerts<span className="hl-m-b o sm">Confirm</span>
            </span>
            <span>
              Limits<span className="hl-m-b l sm">OK</span>
            </span>
          </span>,
        )}
        {zone(
          "recent",
          "Recent payments",
          <span className="hl-m-recent">
            <b className="hl-m-strong">Recent</b>
            <Line left="Rent · 1 Dec" right="−£950.00" />
            <Line left="Priya S · 28 Nov" right="−£40.00" />
          </span>,
        )}
        {zone(
          "limit",
          "Help icon",
          <small>
            Daily limit £2,000 <span className="hl-m-help">?</span> <i>See documentation</i>
          </small>,
        )}
      </div>
    </div>
  );
}
