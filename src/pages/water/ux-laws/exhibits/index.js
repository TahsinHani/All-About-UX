// The twelve flagship exhibits that have their own experiment and side-by-side comparison,
// keyed by exhibit slug. Each component takes ({ part: "experiment" | "compare", onComplete }).
import { AestheticUsabilityEffect } from "./AestheticUsabilityEffect";
import { DohertyThreshold } from "./DohertyThreshold";
import { FittsLaw } from "./FittsLaw";
import { GestaltPrinciples } from "./GestaltPrinciples";
import { HicksLaw } from "./HicksLaw";
import { JakobsLaw } from "./JakobsLaw";
import { MillersLaw } from "./MillersLaw";
import { PeakEndRule } from "./PeakEndRule";
import { RecognitionOverRecall } from "./RecognitionOverRecall";
import { TeslersLaw } from "./TeslersLaw";
import { VonRestorffEffect } from "./VonRestorffEffect";
import { ZeigarnikEffect } from "./ZeigarnikEffect";

export const EXHIBIT_PARTS = {
  "hicks-law": HicksLaw,
  "fitts-law": FittsLaw,
  "jakobs-law": JakobsLaw,
  "millers-law": MillersLaw,
  "teslers-law": TeslersLaw,
  "doherty-threshold": DohertyThreshold,
  "von-restorff-effect": VonRestorffEffect,
  "peak-end-rule": PeakEndRule,
  "zeigarnik-effect": ZeigarnikEffect,
  "gestalt-principles": GestaltPrinciples,
  "aesthetic-usability-effect": AestheticUsabilityEffect,
  "recognition-over-recall": RecognitionOverRecall,
};
