import { BookingExperiment } from "./BookingExperiment";
import { DialogsExperiment } from "./DialogsExperiment";
import { EditorExperiment } from "./EditorExperiment";
import { InboxExperiment } from "./InboxExperiment";
import { OvenExperiment } from "./OvenExperiment";
import { ParcelExperiment } from "./ParcelExperiment";
import { ReorderExperiment } from "./ReorderExperiment";
import { SignupExperiment } from "./SignupExperiment";
import { TrainsExperiment } from "./TrainsExperiment";
import { UploadExperiment } from "./UploadExperiment";

/** Experiment component by the `exp` key each lesson names in data/fire/lab/content.js. */
export const EXPERIMENTS = {
  upload: UploadExperiment,
  oven: OvenExperiment,
  editor: EditorExperiment,
  dialogs: DialogsExperiment,
  booking: BookingExperiment,
  reorder: ReorderExperiment,
  inbox: InboxExperiment,
  trains: TrainsExperiment,
  signup: SignupExperiment,
  parcel: ParcelExperiment,
};

/** Short experiment names, by heuristic id, for the Experiments page. */
export const EXPERIMENT_NAMES = {
  "01": "Simulated upload",
  "02": "Smart oven",
  "03": "Poster editor",
  "04": "Save dialogs",
  "05": "Booking form",
  "06": "Grocery reorder",
  "07": "Inbox clean-up",
  "08": "Departure board",
  "09": "Account sign-up",
  10: "Parcel abroad",
};
