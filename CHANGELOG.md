# @ogds/elements

## 1.0.0-beta.4

### Minor Changes

- a31051f: ogds-header: Re-implements `border-box` sizing. This should simplify integration with USWDS `.grid-container`s. For more specific details, check out the docs.

### Patch Changes

- 42163a5: Fix several ogds-primary-nav and ogds-header layout issues found while integrating the header on paidleave.maryland.gov:
  
  - ogds-primary-nav: fixed nav background tint at desktop width.
  - ogds-header: the drawer's close button now sits in its corner with space below it, instead of being inset by its padding.
  - ogds-header: in the `basic` variant, the primary nav now has space between it and the secondary nav that precedes it, so the nav's first item doesn't overlap it.
  - ogds-header: removed navbar vertical padding below the desktop width, so with the drawer closed the header is only as tall as the menu button (or the logo, if it's taller).
  - ogds-header: below the desktop breakpoint, there's no longer a gap between rows (e.g. between the navbar and the info row). `--ogds-header-row-gap` now only applies at desktop widths.
  - ogds-header: below the desktop breakpoint, the menu button is now always flush with the viewport edge.
  - ogds-header: the info row no longer overflows the viewport horizontally when `--ogds-header-max-width` is wider than the viewport.
  - ogds-primary-nav: pressing Escape with a submenu open now only closes that submenu. Inside the `ogds-header` drawer, it no longer also closes the drawer; a second Escape does that.

## 1.0.0-beta.3

### Patch Changes

- 3983439: Replace the @uswds/uswds dependency with @ogds/uswds
- 585f828: Fix several ogds-primary-nav spacing and sizing issues found while integrating the header on paidleave.maryland.gov, and make component more consistent with USWDS defaults:
  
  - links/summaries own their padding instead of the containing `li`, so each item's touch target fills its whole row. No visual difference from this change.
  - align the first nav item with inline-start at desktop width
  - align hover state and current-page indicator more closely with USWDS

## 1.0.0-beta.2

### Patch Changes

- b1f244d: Added a `counter-separator` slot to `ogds-task-list` so the "of" in the "X of Y tasks completed" counter can be translated.

## 1.0.0-beta.1

### Minor Changes

- 6d56583: Refactor ogds-header component

### Patch Changes

- 691a241: (docs) replace references to @uswds/elements
- 691a241: Bump @uswds/uswds from 3.13.0 to 3.14.0

## 1.0.0-beta.0

### Patch Changes

- 395cb36: - Add documentaton
  - Export types for various front-end frameworks
  - Add component registration helper with collision checking for custom elements
  - Provide React wrapper for web component implementation
- e93235f: Add style tokens to package output
- 21888fc: Adds a prop to the banner component to allow customization of the flag image.
- 10c8666: Updated spanish translation for banner text
- 3661a08: Web components: TypeScript conversion and build improvements.
  - Resolved vite error [#222](https://github.com/uswds/uswds-elements/issues/222#issue-3623280254)
  - Provided types export in package [#221](https://github.com/uswds/uswds-elements/issues/221)

## 1.0.0-alpha.8

### Patch Changes

- 10c8666: Updated spanish translation for banner text

## 1.0.0-alpha.6

### Patch Changes

- 21888fc: Adds a prop to the banner component to allow customization of the flag image.

## 1.0.0-alpha.5

### Patch Changes

- 395cb36: - Add documentaton
  - Export types for various front-end frameworks
  - Add component registration helper with collision checking for custom elements
  - Provide React wrapper for web component implementation

## 1.0.0-alpha.4

### Patch Changes

- 3661a08: Web components: TypeScript conversion and build improvements.
  - Resolved vite error [#222](https://github.com/uswds/uswds-elements/issues/222#issue-3623280254)
  - Provided types export in package [#221](https://github.com/uswds/uswds-elements/issues/221)

## 1.0.0-alpha.3

### Patch Changes

- e93235f: Add style tokens to package output
