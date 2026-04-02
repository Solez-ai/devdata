# devdata.io

> Static, open, developer-focused JSON data library and documentation site.

![devdata.io preview](public/logo-512x512.png)

devdata.io is designed to eliminate repetitive hardcoding and reduce time spent searching for common reference data during frontend and full-stack development. The product provides a small but high-value collection of static JSON files that can be fetched directly from a public URL, without authentication, without rate limits, and without any server-side application logic.

The core idea is simple: if developers repeatedly need a piece of structured reference data, and the data is stable enough to publish as a public resource, then devdata.io hosts it in a clean, searchable, versioned, and easy-to-consume format.

## Features

- **Static-first**: Every public resource is a static file that can be fetched with a standard HTTP GET request.
- **Stable and Predictable**: If a dataset is published, its shape does not change without versioning or migration notes.
- **Simple to Use**: No API keys, sessions, SDKs, or onboarding steps are required.
- **Well-Documented**: Every dataset includes clear examples, schema notes, and implementation guidance.
- **Performant**: Served as static assets directly via CDN (Vercel / GitHub Pages).

## Quick Start

You can fetch any dataset directly from your frontend or backend application using a simple `fetch` request.

```javascript
// Fetch Countries Data
const response = await fetch('https://devdata.io/countries.json');
const countries = await response.json();

console.log(countries[0].name.common); // "United States"
```

## Available Datasets

The initial scope includes the following highly curated public datasets:

- `/countries.json` - A comprehensive list of countries with metadata (ISO codes, flags, dial codes, etc.).
- `/colors/named.json` - A list of CSS named colors with normalized color values (hex, RGB).
- `/timezones.json` - A complete list of IANA time zones with display labels and UTC offsets.
- `/fonts/google.json` - Google Fonts metadata useful for search and font selection workflows.
- `/icons/lucide.json` - A searchable icon dataset with names, tags, and categories.
- `/lorem/paragraphs.json` - Multilingual placeholder text dataset containing various paragraph lengths.
- `/breakpoints.json` - A responsive design reference file containing standard breakpoint values.

## Documentation

The official documentation is available at [devdata.io](https://devdata.io). 

It features a modern, premium, and calm design direction built with Next.js, Tailwind CSS, and shadcn/ui components. The docs site explains what the project is, how to use it, and provides detailed schema references and examples for each dataset.

## Local Development

If you want to contribute or run the documentation site locally:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/devdata/devdata.git
   cd devdata
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Generate data locally (if needed):**
   ```bash
   node scripts/generate-data.mjs
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack

The implementation stays as simple as possible to prioritize easy deployment, editing, and maintenance:

- **Framework**: Next.js (App Router)
- **Styling**: Tailwind CSS + shadcn/ui
- **Data**: Static JSON files hosted in `/public`
- **Hosting**: Vercel (or GitHub Pages)
- **Icons**: Lucide React

## Data Philosophy

All datasets are curated with three priorities:
1. **Correctness**: The data should be accurate and validated.
2. **Predictability**: The schema should stay stable.
3. **Usefulness**: Fields are chosen to solve real developer tasks, not to create filler.

## Contributing

Contributions are welcome! Please read the `SPEC.md` file for details on our code of conduct, and the process for submitting pull requests to us. If you are proposing a new dataset, please ensure it aligns with the core product principles of being widely useful, stable, and static.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
