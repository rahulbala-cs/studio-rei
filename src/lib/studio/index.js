import { studioSdk } from "@contentstack/studio-react";
import { createStudioStack } from "./create-studio-stack";

// Register design tokens and components
import "./register-design-tokens";
import "./register-components";

studioSdk.init({
  // Use a Studio-specific stack so we can safely apply Visual Builder workarounds
  // without affecting the rest of the app's Contentstack queries.
  stackSdk: createStudioStack(),
  cslp: {
    appendTags: true,
  },
});
