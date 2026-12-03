// The six playable Lab experiments, by the demo key used in the concept data.
import { Anchoring } from "./Anchoring";
import { ChangeBlindness } from "./ChangeBlindness";
import { Chunking } from "./Chunking";
import { GestaltSandbox } from "./GestaltSandbox";
import { HickChoice } from "./HickChoice";
import { VonRestorff } from "./VonRestorff";

export const DEMOS = {
  hick: HickChoice,
  cb: ChangeBlindness,
  gest: GestaltSandbox,
  vonr: VonRestorff,
  anch: Anchoring,
  chunk: Chunking,
};
