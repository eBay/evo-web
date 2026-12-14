interface Newsletter {
  slug: string;
  label: string;
  headline: string;
  summary: string;
  homeSummary?: string;
  demo?: "segmented-buttons";
  topics?: { title: string; id: string }[];
}

export const newsletters: Newsletter[] = [
  {
    slug: "2026-november",
    label: "November 2026",
    headline: "React adds select, menu button and segmented buttons",
    summary:
      "Choose a shipping method, open listing actions or switch between views with three new React components.",
    homeSummary:
      "Choose a shipping method, open listing actions or switch views. The November issue also covers star ratings in Marko and popover upgrades.",
    demo: "segmented-buttons",
    topics: [
      {
        title: "Star ratings in Marko",
        id: "star-ratings-in-marko",
      },
      {
        title: "Upgrading popovers and tips",
        id: "upgrading-popovers-and-tips",
      },
      {
        title: "Keyboard and screen reader updates",
        id: "keyboard-and-screen-reader-updates",
      },
    ],
  },
  {
    slug: "2026-october",
    label: "October 2026",
    headline: "New button and navigation class names in Skin",
    summary:
      "See which classes replace the old names, plus Marko date inputs and a chips combobox in both frameworks.",
  },
  {
    slug: "2026-september",
    label: "September 2026",
    headline: "React date inputs and combobox filtering",
    summary:
      "Use a calendar for a single date or date range, and choose who filters suggestions in React and Marko.",
  },
  {
    slug: "2026-august",
    label: "August 2026",
    headline: "React menus and tabs",
    summary:
      "Mix commands, radio choices and checkboxes in a menu, and update how Marko menu groups handle selection.",
  },
  {
    slug: "2026-july",
    label: "July 2026",
    headline: "Calendar selection in React",
    summary:
      "The issue also covers character counts, chart tooltips and the Evo Web theming guide.",
  },
  {
    slug: "2026-june",
    label: "June 2026",
    headline: "Marko adds a calendar and combobox",
    summary: "Catch up on badge markup, chart scaling and caption controls.",
  },
  {
    slug: "2026-may",
    label: "May 2026",
    headline: "React component imports change",
    summary:
      "Find the Marko input migration and the new accordion and dialog components.",
  },
  {
    slug: "2026-april",
    label: "April 2026",
    headline: "Native dialogs in Marko",
    summary: "Explore charts in legacy React and updates to cards and video.",
  },
  {
    slug: "2026-march",
    label: "March 2026",
    headline: "Accordion headers gain icons",
    summary:
      "Panels open and close more smoothly, and React tips move to Floating UI.",
  },
  {
    slug: "2026-february",
    label: "February 2026",
    headline: "Tooltips, infotips and tourtips in Marko",
    summary:
      "Also in February’s issue are the first Evo React button and fixes for video.",
  },
  {
    slug: "2026-january",
    label: "January 2026",
    headline: "React 19 requirements and the first Evo React package",
    summary:
      "Check the upgrade requirement for legacy React, plus changes to large tabs and pagination.",
  },
];

export const [latestNewsletter, ...previousNewsletters] = newsletters;
