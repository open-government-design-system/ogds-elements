import { html } from "lit";
import "./index";
import "../ogds-primary-nav";
import "../ogds-accordion";
import ComponentDocs from "./docs.mdx";
import { getStorybookHelpers } from "@wc-toolkit/storybook-helpers";
import type { Args } from "storybook/internal/csf";
import searchIcon from "@uswds/uswds/img/usa-icons-bg/search--white.svg";

const { args, argTypes, template } = getStorybookHelpers("ogds-header", {
  excludeCategories: ["methods"],
});

// Shared by every story so they all get the same type and content column
// as the FAMLI example
const exampleHeaderStyles = html`
  <style>
    ogds-header {
      --ogds-header-font-family:
        "Source Sans Pro Web", var(--ogds-font-family-helvetica);
      --ogds-header-max-width: calc(
        64rem - 2 * var(--ogds-header-padding-inline)
      );
      --ogds-header-padding-inline: 1rem;

      ogds-primary-nav {
        --ogds-primary-nav-font-family:
          "Source Sans Pro Web", var(--ogds-font-family-helvetica);
      }

      [slot="logo"] img {
        height: 4rem;
        width: auto;
      }
    }

    @media (width >= 64rem) {
      ogds-header {
        --ogds-header-padding-inline: 2rem;

        ogds-primary-nav {
          --ogds-primary-nav-font-size: var(--ogds-font-size-4, 0.9375rem);

          > ul > li > a,
          > ul > li > details > summary {
            padding: var(--ogds-spacing-2, 1rem);
          }
        }
      }
    }

    @media (width < 64rem) {
      ogds-header {
        [slot="logo"] img {
          max-height: 2rem;
        }

        ogds-primary-nav details > ul {
          font-size: var(--ogds-font-size-4, 0.9375rem);
        }
      }
    }
  </style>
`;

const searchStyles = html`
  <style>
    .example-search {
      display: flex;
    }

    .example-search input[type="search"] {
      border: 1px solid var(--ogds-theme-color-base-dark);
      border-radius: 0;
      border-right: none;
      font-family: inherit;
      height: 2.5rem;
      padding-inline: var(--ogds-spacing-1);
    }

    .example-search button {
      background-color: var(--ogds-theme-button-fill-color);
      border: none;
      border-radius: 0 var(--ogds-theme-button-border-radius)
        var(--ogds-theme-button-border-radius) 0;
      color: var(--ogds-theme-button-text-color);
      cursor: pointer;
      font-family: inherit;
      font-weight: 700;
      height: 2.5rem;
      padding-inline: var(--ogds-spacing-105);
    }

    .example-search button:hover {
      background-color: var(--ogds-theme-color-primary-dark);
    }
  </style>
`;

const secondaryLinksStyles = html`
  <style>
    .example-secondary-links {
      display: flex;
      list-style: none;
      margin: 0;
      padding: 0;
    }

    .example-secondary-links li + li {
      border-inline-start: 1px solid var(--ogds-theme-color-base-lighter);
      margin-inline-start: var(--ogds-spacing-1);
      padding-inline-start: var(--ogds-spacing-1);
    }

    .example-secondary-links a {
      color: var(--ogds-theme-color-base);
      font-family: inherit;
      font-size: var(--ogds-theme-type-scale-2xs);
      text-decoration: none;
    }

    .example-secondary-links a:hover {
      color: var(--ogds-theme-color-primary);
      text-decoration: underline;
    }
  </style>
`;

const genericPrimaryNav = html`
  <ogds-primary-nav slot="nav-primary">
    <ul>
      <li><a href="#" aria-current="page">Current section</a></li>
      <li>
        <details>
          <summary>Benefits</summary>
          <ul>
            <li><a href="#">Navigation link</a></li>
            <li><a href="#">Navigation link</a></li>
            <li><a href="#">Navigation link</a></li>
            <li><a href="#">Navigation link</a></li>
          </ul>
        </details>
      </li>
      <li>
        <details>
          <summary>Resources</summary>
          <ul>
            <li><a href="#">Navigation link</a></li>
            <li><a href="#">Navigation link</a></li>
            <li><a href="#">Navigation link</a></li>
          </ul>
        </details>
      </li>
      <li><a href="#">Simple link</a></li>
    </ul>
  </ogds-primary-nav>
`;

const genericSearch = html`
  <form class="example-search" slot="nav-secondary" role="search">
    <input type="search" aria-label="Search" name="q" />
    <button type="submit">Search</button>
  </form>
`;

// This has to be a string for the args-driven
// stories below (Extended/Basic), since `template()` needs slot content as
// HTML strings rather than lit TemplateResults. Hence no `html` tag
const genericPrimaryNavHTML = `
  <ogds-primary-nav>
    <ul>
      <li><a href="#" aria-current="page">Current section</a></li>
      <li>
        <details>
          <summary>Benefits</summary>
          <ul>
            <li><a href="#">Navigation link</a></li>
            <li><a href="#">Navigation link</a></li>
            <li><a href="#">Navigation link</a></li>
            <li><a href="#">Navigation link</a></li>
          </ul>
        </details>
      </li>
      <li>
        <details>
          <summary>Resources</summary>
          <ul>
            <li><a href="#">Navigation link</a></li>
            <li><a href="#">Navigation link</a></li>
            <li><a href="#">Navigation link</a></li>
          </ul>
        </details>
      </li>
      <li><a href="#">Simple link</a></li>
    </ul>
  </ogds-primary-nav>
`;

const genericSearchHTML = `
  <form class="example-search" role="search">
    <input type="search" aria-label="Search" name="q" />
    <button type="submit">Search</button>
  </form>
`;

const secondaryLinksHTML = `
  <ul class="example-secondary-links">
    <li><a href="#">Secondary link</a></li>
    <li><a href="#">Another secondary link</a></li>
  </ul>
`;

export default {
  title: "Components/Header",
  component: "ogds-header",
  tags: ["alpha"],
  args: {
    ...args,
    variant: "extended",
    "logo-slot": `<div><a href="/">Project name</a></div>`,
    "notifications-slot": `<div>Notifications</div>`,
    "nav-secondary-slot": secondaryLinksHTML + genericSearchHTML,
    "nav-primary-slot": genericPrimaryNavHTML,
  },
  argTypes,
  parameters: {
    layout: "fullscreen",
    docs: {
      page: ComponentDocs,
    },
  },
  render: (args: Args) =>
    html`${exampleHeaderStyles} ${searchStyles} ${secondaryLinksStyles}
    ${template(args)}`,
};

export const Extended = {};

export const Basic = {
  args: {
    variant: "basic",
    "notifications-slot": "",
    "nav-secondary-slot": genericSearchHTML,
  },
};

export const FullBleed = {
  name: "Full-bleed rows",
  parameters: {
    docs: {
      description: {
        story:
          "At desktop widths, background-color custom properties paint their row edge-to-edge automatically, while the row's own content stays inside the `--ogds-header-max-width` column. No extra markup or opt-in is required — this uses the same `--ogds-header-navbar-background-color` and `--ogds-header-nav-primary-row-background-color` props as any other example, just set to colors that contrast with the page.",
      },
    },
  },
  render: () => html`
    ${exampleHeaderStyles} ${searchStyles} ${secondaryLinksStyles}
    <style>
      body {
        background-color: var(--ogds-theme-color-base-lightest);
      }

      .full-bleed-example {
        --ogds-header-nav-primary-row-background-color: var(
          --ogds-theme-color-primary-darker
        );
        --ogds-header-navbar-background-color: white;
      }

      /* Only the desktop primary row is dark; the drawer stays white */
      @media (width >= 64rem) {
        .full-bleed-example {
          ogds-primary-nav {
            --ogds-primary-nav-current-indicator-color: var(
              --ogds-theme-color-primary-light
            );
            --ogds-primary-nav-link-color: white;
          }

          [slot="notifications"] {
            color: white;
          }
        }
      }
    </style>
    <ogds-header variant="extended" class="full-bleed-example">
      <div slot="logo"><a href="/">Project name</a></div>
      <div slot="notifications">Notifications</div>
      <ul class="example-secondary-links" slot="nav-secondary">
        <li><a href="#">Secondary link</a></li>
        <li><a href="#">Another secondary link</a></li>
      </ul>
      ${genericSearch} ${genericPrimaryNav}
    </ogds-header>
  `,
};

// The following stories kind of need to be hand-authored markup
// since they're showing a full layout
export const EmpXExample = {
  name: "State agency header with info section",
  render: (args: Args) => html`
    ${exampleHeaderStyles}
    <style>
      .state-with-info-example {
        --ogds-header-nav-primary-row-background-color: #fff;
        background-color: var(--ogds-theme-color-base-lightest);

        ogds-accordion details[open]::details-content {
          position: absolute;
          background-color: var(--ogds-theme-color-base-lightest);
        }

        [slot="info"] {
          padding: 0.5rem 0;
        }
      }

      @media (width >= 64rem) {
        .state-with-info-example {
          --ogds-header-row-gap: 0;
        }
      }
    </style>
    <ogds-header variant=${args.variant} class="state-with-info-example">
      <a slot="logo" href="/">
        <img
          src="https://paidleave.maryland.gov/img/OsA2lxQa9u-400.webp"
          alt="Maryland FAMLI, Family and Medical Leave Insurance"
        />
      </a>
      <div slot="info">
        <strong>Employer:</strong> Bagels Bagels Bagels (44-1112222)
      </div>
      <ogds-accordion slot="nav-secondary" class="with-icon right">
        <details>
          <summary>Signed in as A Person</summary>
          <ul>
            <li><a href="javascript:void(0)">Home</a></li>
            <li><a href="javascript:void(0)">Clients</a></li>
            <li><a href="javascript:void(0)">Reports & payments</a></li>
          </ul>
        </details>
      </ogds-accordion>
      <ogds-primary-nav slot="nav-primary">
        <ul>
          <li><a href="javascript:void(0)">Home</a></li>
          <li><a href="javascript:void(0)">Clients</a></li>
          <li><a href="javascript:void(0)">Reports & payments</a></li>
          <li><a href="javascript:void(0)">Employer details</a></li>
          <li><a href="javascript:void(0)">Team members</a></li>
        </ul>
      </ogds-primary-nav>
    </ogds-header>
  `,
};

export const MarylandFAMLIExample = {
  name: "Maryland FAMLI example (paidleave.maryland.gov)",
  parameters: {
    docs: {
      description: {
        story:
          "Configuring `ogds-header` to reproduce the production header at [paidleave.maryland.gov](https://paidleave.maryland.gov/): a logo image, a primary nav with real section links (some with dropdowns, some without), and a secondary nav holding a registration CTA, a language link, and search. The `.famli-*` look-alike styles stand in for the USWDS buttons and search that the site uses.",
      },
    },
  },
  // Like the empx example, needs to be a full hand-authored layout
  render: (args: Args) => html`
    <style>
      .famli-example {
        /*
         * .grid-container is border-box, ogds-header's max-width excludes
         * its padding, so subtract it to land on the same content column.
         */
        --ogds-header-font-family:
          "Source Sans Pro Web", var(--ogds-font-family-helvetica);
        --ogds-header-max-width: calc(
          64rem - 2 * var(--ogds-header-padding-inline)
        );
        --ogds-header-navbar-background-color: var(
          --ogds-theme-color-base-lightest
        );
        --ogds-header-padding-inline: 1rem;
        --ogds-header-row-gap: 0;

        /* Match the USWDS page text defaults instead of Storybook's */
        -webkit-font-smoothing: auto;
        font-feature-settings: "kern";
        font-kerning: normal;
        font-synthesis: weight style small-caps;
        line-height: 1.15;
        text-rendering: auto;

        ogds-primary-nav {
          --ogds-primary-nav-link-color: var(
            --ogds-theme-color-base-dark,
            #565c65
          );
          --ogds-primary-nav-font-family:
            "Source Sans Pro Web", var(--ogds-font-family-helvetica);
        }

        [slot="logo"] img {
          height: 4rem;
          width: auto;
        }
      }

      .famli-button {
        background-color: var(--ogds-theme-button-fill-color);
        border: none;
        border-radius: var(--ogds-theme-button-border-radius);
        align-items: center;
        color: var(--ogds-theme-button-text-color);
        column-gap: var(--ogds-spacing-1);
        cursor: pointer;
        display: inline-flex;
        font-family: "Source Sans Pro Web", var(--ogds-font-family-helvetica);
        font-size: 1.06rem;
        font-weight: 700;
        line-height: 0.9;
        justify-content: center;
        padding: var(--ogds-spacing-105) var(--ogds-spacing-205);
        text-align: center;
        text-decoration: none;

        &:hover {
          background-color: var(--ogds-theme-color-primary-dark);
        }
      }

      .famli-button--outline {
        background-color: transparent;
        box-shadow: inset 0 0 0 2px var(--ogds-theme-color-primary);
        color: var(--ogds-theme-color-primary);

        &:hover {
          background-color: transparent;
          box-shadow: inset 0 0 0 2px var(--ogds-theme-color-primary-dark);
          color: var(--ogds-theme-color-primary-dark);
        }
      }

      .famli-button-group {
        display: flex;
        gap: var(--ogds-spacing-1);
      }

      .famli-sr-only {
        border: 0;
        clip: rect(0, 0, 0, 0);
        height: 1px;
        margin: -1px;
        overflow: hidden;
        padding: 0;
        position: absolute;
        white-space: nowrap;
        width: 1px;
      }

      .famli-search {
        display: flex;
        width: 100%;

        input[type="search"] {
          appearance: none;
          border: 1px solid var(--ogds-theme-color-base-dark);
          border-radius: 0;
          border-right: none;
          box-sizing: border-box;
          color: var(--ogds-theme-text-color);
          font-family: "Source Sans Pro Web", var(--ogds-font-family-helvetica);
          font-size: 1rem;
          height: 2rem;
          line-height: 1.3;
          margin: 0;
          max-width: 30rem;
          padding: 0 var(--ogds-spacing-1);
          width: 100%;
        }

        button {
          border-radius: 0 var(--ogds-theme-button-border-radius)
            var(--ogds-theme-button-border-radius) 0;
          height: 2rem;
          min-width: 3rem;
          padding: 0 var(--ogds-spacing-105);

          img {
            display: block;
            height: 1.5rem;
            width: 1.5rem;
          }
        }
      }

      @media (width < 1020px) {
        .famli-button-group {
          flex-direction: column;
          gap: var(--ogds-spacing-2);
        }
      }

      @media (width >= 64rem) {
        .famli-secondary-nav {
          align-items: flex-end;
          display: flex;
          flex-direction: column;
          font-size: 0.93rem;
          min-width: calc(27ch + 3rem);
        }

        .famli-search {
          margin-block-start: var(--ogds-spacing-1);
        }

        .famli-example {
          --ogds-header-padding-inline: 2rem;

          ogds-primary-nav {
            --ogds-primary-nav-font-size: var(--ogds-font-size-4, 0.9375rem);

            > ul > li > a,
            > ul > li > details > summary {
              padding: var(--ogds-spacing-2, 1rem);
            }
          }
        }
      }

      @media (width < 64rem) {
        .famli-example {
          [slot="logo"] img {
            max-height: 2rem;
          }

          &::part(menu-btn) {
            font-size: var(--ogds-theme-type-scale-2xs, 0.875rem);
            font-weight: 400;
            padding-inline: var(--ogds-spacing-105, 0.75rem);
            text-transform: uppercase;
          }

          &::part(nav-primary-row) {
            padding-block-start: 0;
          }

          .famli-search {
            margin-block-start: var(--ogds-spacing-2);
          }

          ogds-primary-nav {
            > ul > li + li {
              border-block-start: 1px solid
                var(--ogds-primary-nav-submenu-divider-color);
            }

            > ul > li > a,
            > ul > li > details > summary {
              font-weight: 400;
            }

            > ul > li > a[aria-current="page"],
            > ul > li > details > summary[aria-current="page"] {
              color: var(--ogds-primary-nav-current-indicator-color);
              font-weight: 700;
            }

            details > ul {
              font-size: var(--ogds-font-size-4, 0.9375rem);
              padding-block: 0;
            }

            details > ul a {
              padding: var(--ogds-spacing-1, 0.5rem) 0;
              padding-inline-start: var(--ogds-spacing-4, 2rem);
            }
          }
        }
      }
    </style>

    <ogds-header variant=${args.variant} class="famli-example">
      <div slot="logo">
        <a href="/">
          <img
            src="https://paidleave.maryland.gov/img/OsA2lxQa9u-1200.webp"
            alt="Maryland FAMLI, Family and Medical Leave Insurance"
            width="1200"
            height="246"
          />
        </a>
      </div>

      <div class="famli-secondary-nav" slot="nav-secondary">
        <div class="famli-button-group">
          <a
            class="famli-button famli-button--outline"
            href="javascript:void(0)"
            >Register with FAMLI or sign in</a
          >
          <a class="famli-button" href="javascript:void(0)">Languages</a>
        </div>
        <search>
          <form class="famli-search" role="search">
            <label class="famli-sr-only" for="famli-search">Search</label>
            <input id="famli-search" type="search" name="q" />
            <button class="famli-button" type="submit">
              <img src=${searchIcon} alt="Search" />
            </button>
          </form>
        </search>
      </div>

      <ogds-primary-nav slot="nav-primary">
        <ul>
          <li>
            <details>
              <summary>About the program</summary>
              <ul>
                <li><a href="/about-the-program/">Learn how FAMLI works</a></li>
                <li>
                  <a href="/about-the-program/law-and-regulations/"
                    >Law and regulations</a
                  >
                </li>
              </ul>
            </details>
          </li>
          <li>
            <details>
              <summary>For employers</summary>
              <ul>
                <li>
                  <a href="/employers/">Employer requirements for FAMLI</a>
                </li>
                <li>
                  <a href="/employers/understand-employer-registration/"
                    >Understand employer registration</a
                  >
                </li>
                <li>
                  <a href="/employers/manage-famli-for-clients/"
                    >Manage FAMLI for clients</a
                  >
                </li>
                <li>
                  <a href="/employers/understand-your-plan/"
                    >Understand your plan</a
                  >
                </li>
                <li>
                  <a href="/employers/submit-quarterly-reports/"
                    >Submit quarterly reports</a
                  >
                </li>
                <li>
                  <a href="/employers/make-contributions/"
                    >Make contributions</a
                  >
                </li>
                <li>
                  <a href="/employers/leave-management/">Leave management</a>
                </li>
              </ul>
            </details>
          </li>
          <li><a href="/employees/" aria-current="page">For employees</a></li>
          <li><a href="/connect-with-us/">Connect with us</a></li>
        </ul>
      </ogds-primary-nav>
    </ogds-header>
  `,
};

export const WorkerXExample = {
  name: "State agency example with notifications",
  parameters: {
    docs: {
      description: {
        story:
          "Configuring `ogds-header` to reproduce a state agency header with an account status & search in the secondary nav area, a notification count in the notifications slot, and an `ogds-primary-nav` with several dropdown sections.",
      },
    },
  },
  // Hand-authored markup for layout as above
  render: (args: Args) => html`
    ${exampleHeaderStyles} ${searchStyles}
    <style>
      .example-workerx-header {
        background-color: var(--ogds-theme-color-base-lightest);
        --ogds-header-row-gap: 0;
      }

      .example-account {
        color: var(--ogds-theme-text-color);
        font-family: inherit;
        font-size: var(--ogds-theme-type-scale-2xs);
      }

      .example-notification-badge {
        align-items: center;
        background-color: var(--ogds-theme-color-secondary);
        border-radius: 50%;
        color: var(--ogds-color-white, #fff);
        display: inline-flex;
        font-size: var(--ogds-theme-type-scale-3xs);
        font-weight: 700;
        height: 1.25rem;
        justify-content: center;
        margin-inline-start: var(--ogds-spacing-05, 0.25rem);
        width: 1.25rem;
      }
    </style>

    <ogds-header class="example-workerx-header" variant=${args.variant}>
      <a slot="logo" href="/">
        <img
          src="https://paidleave.maryland.gov/img/OsA2lxQa9u-400.webp"
          alt="Maryland FAMLI, Family and Medical Leave Insurance"
        />
      </a>

      <div slot="notifications">
        Notifications
        <span class="example-notification-badge">10</span>
      </div>

      ${genericSearch}
      <div class="example-account" slot="nav-secondary">
        Signed in as <strong>Mindy</strong>
      </div>

      <ogds-primary-nav slot="nav-primary">
        <ul>
          <li><a href="#">Home</a></li>
          <li>
            <details open>
              <summary>Claims Center</summary>
              <ul>
                <li><a href="#">File a new claim</a></li>
                <li><a href="#">Track my claims</a></li>
                <li><a href="#" aria-current="page">Manage my claims</a></li>
                <li><a href="#">FAMLI forms and documents</a></li>
              </ul>
            </details>
          </li>
          <li>
            <details>
              <summary>Leave Center</summary>
              <ul>
                <li><a href="#">Navigation link</a></li>
                <li><a href="#">Navigation link</a></li>
              </ul>
            </details>
          </li>
          <li>
            <details>
              <summary>Notices &amp; tax forms</summary>
              <ul>
                <li><a href="#">Navigation link</a></li>
                <li><a href="#">Navigation link</a></li>
              </ul>
            </details>
          </li>
          <li>
            <details>
              <summary>Appeals Center</summary>
              <ul>
                <li><a href="#">Navigation link</a></li>
                <li><a href="#">Navigation link</a></li>
              </ul>
            </details>
          </li>
          <li>
            <details>
              <summary>Support</summary>
              <ul>
                <li><a href="#">Navigation link</a></li>
                <li><a href="#">Navigation link</a></li>
              </ul>
            </details>
          </li>
        </ul>
      </ogds-primary-nav>
    </ogds-header>
  `,
};
