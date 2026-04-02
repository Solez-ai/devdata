export type Dataset = {
  id: string;
  name: string;
  path: string;
  description: string;
  category?: string;
  schema: { field: string; type: string; description: string }[];
  exampleCode: string;
  exampleResponse: string;
};

export const datasets: Dataset[] = [
  {
    id: "countries",
    name: "Countries",
    path: "/datasets/countries",
    description: "A comprehensive list of countries with common developer-friendly metadata such as country name, ISO codes, flag emoji, dial code, currency code, region, and subregion.",
    schema: [
      { field: "name.common", type: "string", description: "The common name of the country." },
      { field: "name.official", type: "string", description: "The official name of the country." },
      { field: "cca2", type: "string", description: "ISO 3166-1 alpha-2 code." },
      { field: "cca3", type: "string", description: "ISO 3166-1 alpha-3 code." },
      { field: "flag", type: "string", description: "The emoji flag representation." },
      { field: "idd.root", type: "string", description: "The root calling code (e.g. +1)." },
      { field: "currencies", type: "object", description: "Object containing currency details." },
      { field: "region", type: "string", description: "The geographic region." }
    ],
    exampleCode: `const res = await fetch('https://devdata.io/countries.json');
const countries = await res.json();
console.log(countries.find(c => c.cca2 === 'US'));`,
    exampleResponse: `[
  {
    "name": {
      "common": "United States",
      "official": "United States of America"
    },
    "cca2": "US",
    "cca3": "USA",
    "flag": "🇺🇸",
    "idd": {
      "root": "+1",
      "suffixes": [""]
    },
    "currencies": {
      "USD": {
        "name": "United States dollar"
      }
    },
    "region": "Americas",
    "subregion": "North America"
  }
]`
  },
  {
    id: "colors/named",
    name: "Named Colors",
    path: "/datasets/colors/named",
    description: "A list of CSS named colors with their names and normalized color values, including hex and RGB representations.",
    schema: [
      { field: "name", type: "string", description: "The CSS named color (e.g., 'aliceblue')." },
      { field: "hex", type: "string", description: "The hexadecimal representation (e.g., '#f0f8ff')." },
      { field: "rgb", type: "string", description: "The RGB representation (e.g., 'rgb(240, 248, 255)')." }
    ],
    exampleCode: `const res = await fetch('https://devdata.io/colors/named.json');
const colors = await res.json();
console.log(colors[0]);`,
    exampleResponse: `[
  {
    "name": "aliceblue",
    "hex": "#f0f8ff",
    "rgb": "rgb(240, 248, 255)"
  }
]`
  },
  {
    id: "timezones",
    name: "Timezones",
    path: "/datasets/timezones",
    description: "A complete list of IANA time zones with useful display labels, UTC offsets, and region grouping.",
    schema: [
      { field: "identifier", type: "string", description: "The IANA timezone identifier." },
      { field: "label", type: "string", description: "A human-readable display label." },
      { field: "region", type: "string", description: "The broad region (e.g., America, Europe)." },
      { field: "utcOffset", type: "string", description: "The standard UTC offset." }
    ],
    exampleCode: `const res = await fetch('https://devdata.io/timezones.json');
const timezones = await res.json();
console.log(timezones.find(tz => tz.identifier === 'America/New_York'));`,
    exampleResponse: `[
  {
    "identifier": "America/New_York",
    "label": "New York, America",
    "region": "America",
    "utcOffset": "GMT-4"
  }
]`
  },
  {
    id: "fonts/google",
    name: "Google Fonts",
    path: "/datasets/fonts/google",
    description: "A dataset containing Google Fonts metadata that is useful for search, discovery, and font selection workflows.",
    schema: [
      { field: "family", type: "string", description: "The font family name." },
      { field: "category", type: "string", description: "The font category (e.g., serif, sans-serif)." },
      { field: "variants", type: "array", description: "Available font weights and styles." },
      { field: "subsets", type: "array", description: "Supported character subsets." }
    ],
    exampleCode: `const res = await fetch('https://devdata.io/fonts/google.json');
const fonts = await res.json();
console.log(fonts.find(f => f.family === 'Inter'));`,
    exampleResponse: `[
  {
    "family": "Inter",
    "category": "sans-serif",
    "variants": ["100", "200", "300", "regular", "500", "600", "700", "800", "900"],
    "subsets": ["latin", "cyrillic"]
  }
]`
  },
  {
    id: "icons/lucide",
    name: "Lucide Icons",
    path: "/datasets/icons/lucide",
    description: "A searchable icon dataset with icon names, tags, categories, and aliases.",
    schema: [
      { field: "name", type: "string", description: "The canonical icon name." },
      { field: "tags", type: "array", description: "Keywords for search discoverability." },
      { field: "category", type: "string", description: "The broad grouping category." },
      { field: "aliases", type: "array", description: "Alternative names for the icon." }
    ],
    exampleCode: `const res = await fetch('https://devdata.io/icons/lucide.json');
const icons = await res.json();
console.log(icons.find(i => i.name === 'home'));`,
    exampleResponse: `[
  {
    "name": "home",
    "tags": ["house", "building", "estate"],
    "category": "navigation",
    "aliases": ["house"]
  }
]`
  },
  {
    id: "lorem/paragraphs",
    name: "Lorem Paragraphs",
    path: "/datasets/lorem/paragraphs",
    description: "A multilingual placeholder text dataset containing short and longer paragraphs.",
    schema: [
      { field: "language", type: "string", description: "The language code (e.g., 'en')." },
      { field: "variant", type: "string", description: "Length variant (short, medium, long)." },
      { field: "text", type: "string", description: "The actual placeholder text." }
    ],
    exampleCode: `const res = await fetch('https://devdata.io/lorem/paragraphs.json');
const paragraphs = await res.json();
console.log(paragraphs[0]);`,
    exampleResponse: `[
  {
    "language": "en",
    "variant": "short",
    "text": "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
  }
]`
  },
  {
    id: "breakpoints",
    name: "Breakpoints",
    path: "/datasets/breakpoints",
    description: "A responsive design reference file containing standard breakpoint values and related labels.",
    schema: [
      { field: "name", type: "string", description: "The breakpoint identifier (e.g., 'sm', 'md')." },
      { field: "value", type: "string", description: "The pixel value for the breakpoint." },
      { field: "note", type: "string", description: "Usage notes for the breakpoint." }
    ],
    exampleCode: `const res = await fetch('https://devdata.io/breakpoints.json');
const breakpoints = await res.json();
console.log(breakpoints[0]);`,
    exampleResponse: `[
  {
    "name": "sm",
    "value": "640px",
    "note": "Mobile devices (landscape)"
  }
]`
  }
];
