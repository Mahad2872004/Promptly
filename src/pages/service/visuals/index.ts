import type React from "react";
import type { ServiceContent } from "../../../content/services";
import { CodePreview } from "./CodePreview";
import { DecisionFlow } from "./DecisionFlow";
import { Roadmap } from "./Roadmap";
import { SystemsMap } from "./SystemsMap";

/** Each service's visual, shared by its own page and the services overview. */
export const SERVICE_VISUALS: Record<ServiceContent["visual"], React.ComponentType> = {
  code: CodePreview,
  "decision-flow": DecisionFlow,
  "systems-map": SystemsMap,
  roadmap: Roadmap,
};
