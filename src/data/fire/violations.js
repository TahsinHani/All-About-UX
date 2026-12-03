export const VIOLATION_SCENARIOS = [
  {
    scene:
      "You press “Export report”. Nothing on the screen changes for 20 seconds. Then a file appears in your downloads.",
    snippet: "[ Export report ]   …   …   …",
    opts: [1, 5, 8, 10],
    a: 1,
    why: "There was no acknowledgement and no progress. People will press again, creating duplicate exports — or assume it failed.",
  },
  {
    scene:
      "A photo editor lets you crop an image, but the only way to reverse a crop is to re-open the original file and start over.",
    snippet: "Crop ✓   Undo ✗   History ✗",
    opts: [3, 5, 7, 4],
    a: 3,
    also: 5,
    why: "There is no emergency exit from an unwanted action. Undo would solve it. Preventing accidental crops (Error prevention) helps too, but the core failure is the missing way back.",
  },
  {
    scene:
      "A government form asks for your “Domicile jurisdiction identifier”. It means your home postcode.",
    snippet: "Domicile jurisdiction identifier: [________]",
    opts: [2, 6, 9, 10],
    a: 2,
    why: "The system speaks its own administrative language instead of the user’s. “Postcode” is the word people use.",
  },
  {
    scene:
      "In one app, swiping left on an item archives it. On another screen of the same app, swiping left deletes it permanently.",
    snippet: "Inbox: ← archive     Drafts: ← delete forever",
    opts: [4, 3, 1, 7],
    a: 4,
    also: 5,
    why: "The same gesture means different things in different places. It also creates a serious risk of accidental deletion — an error-prevention failure as well.",
  },
  {
    scene:
      "A seat-booking form lets you submit a return flight that departs before your outbound flight arrives. The error only appears at payment.",
    snippet: "Out: 14 Mar 18:00   Return: 14 Mar 09:00   [Pay]",
    opts: [5, 9, 1, 2],
    a: 5,
    why: "The impossible combination could have been prevented by constraining the return options to times after arrival.",
  },
  {
    scene:
      "A design tool’s export dialog requires you to type the file format (e.g. “PNG-24”) into a text box. There is no list of options.",
    snippet: "Format: [__________]",
    opts: [6, 2, 8, 7],
    a: 6,
    why: "People must recall exact format names. Showing the available formats lets them recognise the right one.",
  },
  {
    scene:
      "A project tool’s dashboard shows 14 charts, 3 news widgets and a tips carousel. Most people come only to check today’s tasks.",
    snippet: "▦ ▦ ▦ ▦ ▦ ▦ ▦ ▦ ▦ ▦ ▦ ▦ ▦ ▦   ☰ ☰ ☰   ✦ ✦",
    opts: [8, 7, 4, 1],
    a: 8,
    why: "Irrelevant information competes with the one thing most people came to see, lowering its visibility.",
  },
  {
    scene: "Saving fails and the app shows: “Exception in thread main: java.io.IOException”.",
    snippet: "⚠ Exception in thread main: java.io.IOException",
    opts: [9, 2, 10, 1],
    a: 9,
    also: 2,
    why: "The message doesn’t say what went wrong in human terms or how to recover (for example: “Couldn’t save — you’re offline. Your changes are kept; we’ll retry when you reconnect.”). It is also system language rather than the user’s.",
  },
];
