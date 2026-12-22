---
"@ogds/elements": patch
---

Fix several ogds-primary-nav and ogds-header layout issues found while integrating the header on paidleave.maryland.gov:

- ogds-primary-nav: fixed nav background tint at desktop width.
- ogds-header: the drawer's close button now sits in its corner with space below it, instead of being inset by its padding.
- ogds-header: in the `basic` variant, the primary nav now has space between it and the secondary nav that precedes it, so the nav's first item doesn't overlap it.
- ogds-header: removed navbar vertical padding below the desktop width, so with the drawer closed the header is only as tall as the menu button (or the logo, if it's taller).
- ogds-header: below the desktop breakpoint, there's no longer a gap between rows (e.g. between the navbar and the info row). `--ogds-header-row-gap` now only applies at desktop widths.
- ogds-header: below the desktop breakpoint, the menu button is now always flush with the viewport edge.
- ogds-header: the info row no longer overflows the viewport horizontally when `--ogds-header-max-width` is wider than the viewport.
- ogds-primary-nav: pressing Escape with a submenu open now only closes that submenu. Inside the `ogds-header` drawer, it no longer also closes the drawer; a second Escape does that.