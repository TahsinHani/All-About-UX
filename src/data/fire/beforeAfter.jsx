export const BEFORE_AFTER_PAIRS = [
  {
    id: "delete",
    title: "Deleting a project",
    before: (
      <div className="ba-card">
        <b>Are you sure?</b>
        <span>This action cannot be undone.</span>
        <span className="ba-btns">
          <span className="m-btn grey">OK</span>
          <span className="m-btn grey">Cancel</span>
        </span>
      </div>
    ),
    after: (
      <div className="ba-card">
        <b>Delete “Q3 Launch Plan”?</b>
        <span>
          This removes 14 files for all 6 members. Deleted projects stay in Trash for 30 days.
        </span>
        <span className="ba-btns">
          <span className="m-btn ghostb">Keep project</span>
          <span className="m-btn danger">Delete project</span>
        </span>
      </div>
    ),
    notes: [
      [
        "Names the object and the consequence",
        "People confirm what they understand. “14 files for all 6 members” makes the stakes concrete (2 Match with real world, 5 Error prevention).",
      ],
      [
        "Verb labels instead of OK / Cancel",
        "Buttons say what they do, so nobody has to re-read the question (4 Consistency, 6 Recognition).",
      ],
      [
        "A way back",
        "A 30-day trash turns a catastrophe into a recoverable mistake (3 User control and freedom).",
      ],
      [
        "Destructive styling",
        "The dangerous action looks different — with a label, not colour alone.",
      ],
    ],
  },
  {
    id: "upload",
    title: "Uploading files",
    before: (
      <div className="ba-card">
        <span className="ba-spin" aria-hidden="true" />
        <b>Please wait…</b>
      </div>
    ),
    after: (
      <div className="ba-card">
        <b>Uploading 3 of 5 files</b>
        <span className="ba-bar">
          <i
            style={{
              width: "42%",
            }}
          />
        </span>
        <span>17 MB of 40 MB · about 30 seconds left</span>
        <span className="ba-btns">
          <span className="m-btn ghostb">Cancel upload</span>
        </span>
      </div>
    ),
    notes: [
      [
        "Determinate progress",
        "People can see how far along it is and how long is left (1 Visibility of system status).",
      ],
      [
        "Specific status",
        "“3 of 5 files” tells them what is happening, not only that something is.",
      ],
      [
        "An exit",
        "Cancelling a wrong upload shouldn’t require closing the tab (3 User control and freedom).",
      ],
    ],
  },
  {
    id: "search",
    title: "A search with no results",
    before: (
      <div className="ba-card">
        <span className="ba-search">sofa bedd</span>
        <b>0 results</b>
      </div>
    ),
    after: (
      <div className="ba-card">
        <span className="ba-search">sofa bedd</span>
        <b>No results for “sofa bedd”</b>
        <span>
          {"Did you mean "}
          <u>sofa bed</u>? (42 results)
        </span>
        <span>
          {"3 filters are on: "}
          <u>Under £200</u>
          {" · "}
          <u>Grey</u>
          {" · "}
          <u>In stock</u>
          {" — "}
          <u>Clear all</u>
        </span>
      </div>
    ),
    notes: [
      [
        "Diagnoses the cause",
        "A likely typo and active filters are the two usual reasons for empty results (9 Recognise, diagnose, recover).",
      ],
      [
        "Offers the fix in one step",
        "The correction and “Clear all” are right there — no re-typing (6 Recognition, 7 Efficiency).",
      ],
      [
        "Shows hidden state",
        "Filters applied earlier are easy to forget; surfacing them restores visibility (1).",
      ],
    ],
  },
];
