import { MockHeading } from "./parts";

/**
 * The three screens of the daily mystery. `zone(id, label, content)` wraps each part
 * in something you can tap.
 */
export function MysterySpecimen({ id, zone }) {
  if (id === "signup") {
    return (
      <div className="hl-m">
        <div className="hl-m-pad hl-m-stack">
          {zone(
            "head",
            "Heading",
            <>
              <MockHeading>Create your Snackr account</MockHeading>
              <small>Order from 200 kitchens near you.</small>
            </>,
          )}
          {zone(
            "fields",
            "Form fields",
            <>
              <span className="hl-m-lbl first">Name</span>
              <span className="hl-m-in">Sam Okafor</span>
              <span className="hl-m-lbl">Email</span>
              <span className="hl-m-in">sam@example.com</span>
              <span className="hl-m-lbl">Password</span>
              <span className="hl-m-in">••••••••••</span>
            </>,
          )}
          {zone(
            "actions",
            "Buttons",
            <span className="hl-m-row">
              <span className="hl-m-b">Create account</span>
              <span className="hl-m-b">Clear form</span>
            </span>,
          )}
          {zone(
            "login",
            "Log in link",
            <small>
              Already have an account? <span className="hl-m-link">Log in</span>
            </small>,
          )}
        </div>
      </div>
    );
  }

  if (id === "upload") {
    return (
      <div className="hl-m">
        <div className="hl-m-pad hl-m-stack">
          {zone(
            "head",
            "Heading",
            <>
              <MockHeading>Share files with your team</MockHeading>
              <small>Files are scanned before anyone can open them.</small>
            </>,
          )}
          {zone(
            "file",
            "Selected file",
            <span className="hl-m-in hl-m-line">
              <span>site-photos.zip</span>
              <span>340 MB</span>
            </span>,
          )}
          {zone("button", "Upload button", <span className="hl-m-b">Upload</span>)}
          {zone(
            "share",
            "Sharing setting",
            <small>
              Who can see this: <b className="hl-m-strong">Design team (12 people)</b>
            </small>,
          )}
        </div>
      </div>
    );
  }

  // "onboard": a modal you can't close.
  return (
    <div className="hl-m hl-m-backdrop">
      <div className="hl-m-dialog">
        <div className="hl-m-pad hl-m-stack">
          {zone(
            "top",
            "Top of the dialog",
            <span className="hl-m-line hl-m-dialog-top">
              <b className="hl-m-strong">Welcome to Tasklane</b>
              <span style={{ width: 30 }} />
            </span>,
          )}
          {zone(
            "step",
            "Step indicator",
            <>
              <small>Step 2 of 7</small>
              <span className="hl-m-bar" style={{ marginTop: 6 }}>
                <i style={{ width: "28%" }} />
              </span>
            </>,
          )}
          {zone(
            "choices",
            "Choices",
            <>
              <MockHeading>How big is your team?</MockHeading>
              <span className="hl-m-row" style={{ marginTop: 8 }}>
                {["Just me", "2–10", "11–50", "50+"].map((size) => (
                  <span key={size} className="hl-m-b o">
                    {size}
                  </span>
                ))}
              </span>
            </>,
          )}
          {zone(
            "next",
            "Continue button",
            <span className="hl-m-row end">
              <span className="hl-m-b">Continue</span>
            </span>,
          )}
        </div>
      </div>
    </div>
  );
}
