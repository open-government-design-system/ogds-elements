/// <reference types="vite/client" />

declare module "*.mdx" {
  const content: unknown;
  export default content;
}

import type { CSSResultGroup } from "lit";

// Asset imports
declare module "*.svg" {
  const content: string;
  export default content;
}

declare module "*.scss?inline" {
  const content: string;
  export default content;
}

declare module "*.svg?inline" {
  const content: string;
  export default content;
}

declare module "*.png" {
  const content: string;
  export default content;
}

declare module "*.jpg" {
  const content: string;
  export default content;
}

declare module "*.jpeg" {
  const content: string;
  export default content;
}

// USWDS specific module declarations
declare module "@ogds/uswds/img/us_flag_small.png" {
  const content: string;
  export default content;
}

declare module "@ogds/uswds/img/icon-dot-gov.svg" {
  const content: string;
  export default content;
}

declare module "@ogds/uswds/img/icon-https.svg" {
  const content: string;
  export default content;
}

declare module "@ogds/uswds/img/usa-icons/close.svg" {
  const content: string;
  export default content;
}

declare module "@ogds/uswds/img/usa-icons/expand_more.svg" {
  const content: string;
  export default content;
}

declare module "@ogds/uswds/img/usa-icons/expand_less.svg" {
  const content: string;
  export default content;
}

declare module "@ogds/uswds/img/usa-icons/lock.svg" {
  const content: string;
  export default content;
}

declare module "@ogds/uswds/img/usa-icons-bg/search--white.svg" {
  const content: string;
  export default content;
}

declare module "@ogds/uswds/scss/stylesheets/packages/_usa-banner.scss?inline" {
  const content: string;
  export default content;
}
