// "Projects We Served In" on the home page: logos of societies, builders and companies Brikon has worked for.
//
// Only list clients Brikon has really worked for, and only use a company's logo with its permission.
// Put logo files in public/clients/ (PNG, SVG or WebP, ideally on a white or transparent background),
// then add an entry like { name: "Green Valley Society", logo: "/clients/green-valley.png" }.
// Leave out `logo` to show the name as a text tile instead.
// The section stays hidden until at least one client is listed.

export type Client = { name: string; logo?: string };

/** Shown in the first label, e.g. "1,200+". Leave empty to hide the line. Use your real count. */
export const HAPPY_CUSTOMERS = "";

/** Housing societies, apartments and builder projects (top row) */
export const RESIDENTIAL_CLIENTS: Client[] = [];

/** Offices, shops, factories and other businesses (bottom row) */
export const COMMERCIAL_CLIENTS: Client[] = [];
