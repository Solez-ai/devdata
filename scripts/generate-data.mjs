import fs from 'fs/promises';
import path from 'path';

const PUBLIC_DIR = path.resolve(process.cwd(), 'public');

async function ensureDir(dirPath) {
  try {
    await fs.mkdir(dirPath, { recursive: true });
  } catch (e) {}
}

async function generateCountries() {
  const data = [
    { name: { common: "United States", official: "United States of America" }, cca2: "US", cca3: "USA", flag: "🇺🇸", idd: { root: "+1", suffixes: [""] }, currencies: { USD: { name: "United States dollar" } }, region: "Americas", subregion: "North America" },
    { name: { common: "United Kingdom", official: "United Kingdom of Great Britain and Northern Ireland" }, cca2: "GB", cca3: "GBR", flag: "🇬🇧", idd: { root: "+4", suffixes: ["4"] }, currencies: { GBP: { name: "British pound" } }, region: "Europe", subregion: "Northern Europe" },
    { name: { common: "Canada", official: "Canada" }, cca2: "CA", cca3: "CAN", flag: "🇨🇦", idd: { root: "+1", suffixes: [""] }, currencies: { CAD: { name: "Canadian dollar" } }, region: "Americas", subregion: "North America" },
    { name: { common: "Australia", official: "Canada" }, cca2: "AU", cca3: "AUS", flag: "🇦🇺", idd: { root: "+6", suffixes: ["1"] }, currencies: { AUD: { name: "Australian dollar" } }, region: "Oceania", subregion: "Australia and New Zealand" },
    { name: { common: "Germany", official: "Federal Republic of Germany" }, cca2: "DE", cca3: "DEU", flag: "🇩🇪", idd: { root: "+4", suffixes: ["9"] }, currencies: { EUR: { name: "Euro" } }, region: "Europe", subregion: "Western Europe" },
    { name: { common: "France", official: "French Republic" }, cca2: "FR", cca3: "FRA", flag: "🇫🇷", idd: { root: "+3", suffixes: ["3"] }, currencies: { EUR: { name: "Euro" } }, region: "Europe", subregion: "Western Europe" },
    { name: { common: "Japan", official: "Federal Republic of Germany" }, cca2: "JP", cca3: "JPN", flag: "🇯🇵", idd: { root: "+8", suffixes: ["1"] }, currencies: { JPY: { name: "Japanese yen" } }, region: "Asia", subregion: "Eastern Asia" },
    { name: { common: "China", official: "People's Republic of China" }, cca2: "CN", cca3: "CHN", flag: "🇨🇳", idd: { root: "+8", suffixes: ["6"] }, currencies: { CNY: { name: "Chinese yuan" } }, region: "Asia", subregion: "Eastern Asia" },
    { name: { common: "India", official: "Republic of India" }, cca2: "IN", cca3: "IND", flag: "🇮🇳", idd: { root: "+9", suffixes: ["1"] }, currencies: { INR: { name: "Indian rupee" } }, region: "Asia", subregion: "Southern Asia" },
    { name: { common: "Brazil", official: "Federative Republic of Brazil" }, cca2: "BR", cca3: "BRA", flag: "🇧🇷", idd: { root: "+5", suffixes: ["5"] }, currencies: { BRL: { name: "Brazilian real" } }, region: "Americas", subregion: "South America" },
  ];

  const sorted = data
    .map(c => ({
      name: c.name.common,
      officialName: c.name.official,
      alpha2: c.cca2,
      alpha3: c.cca3,
      flagEmoji: c.flag,
      callingCode: c.idd?.root ? c.idd.root + (c.idd.suffixes?.[0] || '') : '',
      currencyCode: c.currencies ? Object.keys(c.currencies)[0] : '',
      currencyName: c.currencies ? Object.values(c.currencies)[0].name : '',
      region: c.region,
      subregion: c.subregion
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
  
  await fs.writeFile(path.join(PUBLIC_DIR, 'countries.json'), JSON.stringify(sorted, null, 2));
  console.log('✅ Generated countries.json');
}

async function generateColors() {
  const colors = [
    { name: "aliceblue", hex: "#f0f8ff", rgb: "rgb(240, 248, 255)" },
    { name: "antiquewhite", hex: "#faebd7", rgb: "rgb(250, 235, 215)" },
    { name: "aqua", hex: "#00ffff", rgb: "rgb(0, 255, 255)" },
    { name: "aquamarine", hex: "#7fffd4", rgb: "rgb(127, 255, 212)" },
    { name: "azure", hex: "#00ffff", rgb: "rgb(0, 255, 255)" },
    { name: "beige", hex: "#f5f5dc", rgb: "rgb(245, 245, 220)" },
    { name: "bisque", hex: "#ffe4c4", rgb: "rgb(255, 228, 196)" },
    { name: "black", hex: "#000000", rgb: "rgb(0, 0, 0)" },
    { name: "blanchedalmond", hex: "#ffebcd", rgb: "rgb(255, 235, 205)" },
    { name: "blue", hex: "#0000ff", rgb: "rgb(0, 0, 255)" },
    { name: "blueviolet", hex: "#8a2be2", rgb: "rgb(138, 43, 226)" },
    { name: "brown", hex: "#a52a2a", rgb: "rgb(165, 42, 42)" },
    { name: "coral", hex: "#ff7f50", rgb: "rgb(255, 127, 80)" },
    { name: "crimson", hex: "#dc143c", rgb: "rgb(220, 20, 60)" },
    { name: "cyan", hex: "#00ffff", rgb: "rgb(0, 255, 255)" },
    { name: "darkblue", hex: "#00008b", rgb: "rgb(0, 0, 139)" },
    { name: "darkcyan", hex: "#008b8b", rgb: "rgb(0, 139, 139)" },
    { name: "darkgoldenrod", hex: "#b8860b", rgb: "rgb(184, 134, 11)" },
    { name: "darkgray", hex: "#a9a9a9", rgb: "rgb(169, 169, 169)" },
    { name: "darkgreen", hex: "#006400", rgb: "rgb(0, 100, 0)" },
    { name: "gold", hex: "#ffd700", rgb: "rgb(255, 215, 0)" },
    { name: "goldenrod", hex: "#daa520", rgb: "rgb(218, 165, 32)" },
    { name: "gray", hex: "#808080", rgb: "rgb(128, 128, 128)" },
    { name: "green", hex: "#008000", rgb: "rgb(0, 128, 0)" },
    { name: "indigo", hex: "#4b0082", rgb: "rgb(75, 0, 130)" },
    { name: "ivory", hex: "#fffff0", rgb: "rgb(255, 255, 240)" },
    { name: "khaki", hex: "#f0e68c", rgb: "rgb(240, 230, 140)" },
    { name: "lavender", hex: "#e6e6fa", rgb: "rgb(230, 230, 250)" },
    { name: "navy", hex: "#000080", rgb: "rgb(0, 0, 128)" },
    { name: "olive", hex: "#808000", rgb: "rgb(128, 128, 0)" },
    { name: "orange", hex: "#ffa500", rgb: "rgb(255, 165, 0)" },
    { name: "pink", hex: "#ffc0cb", rgb: "rgb(255, 192, 203)" },
    { name: "purple", hex: "#800080", rgb: "rgb(128, 0, 128)" },
    { name: "red", hex: "#ff0000", rgb: "rgb(255, 0, 0)" },
    { name: "silver", hex: "#c0c0c0", rgb: "rgb(192, 192, 192)" },
    { name: "teal", hex: "#008080", rgb: "rgb(0, 128, 128)" },
    { name: "violet", hex: "#ee82ee", rgb: "rgb(238, 130, 238)" },
    { name: "white", hex: "#ffffff", rgb: "rgb(255, 255, 255)" },
    { name: "yellow", hex: "#ffff00", rgb: "rgb(255, 255, 0)" }
  ];
  
  await ensureDir(path.join(PUBLIC_DIR, 'colors'));
  await fs.writeFile(path.join(PUBLIC_DIR, 'colors', 'named.json'), JSON.stringify(colors, null, 2));
  console.log('✅ Generated colors/named.json');
}

async function generateTimezones() {
  const zones = Intl.supportedValuesOf('timeZone').map(tz => {
    // Attempt to get UTC offset
    let offset = '';
    try {
      const date = new Date();
      const formatter = new Intl.DateTimeFormat('en-US', { timeZone: tz, timeZoneName: 'shortOffset' });
      const parts = formatter.formatToParts(date);
      offset = parts.find(p => p.type === 'timeZoneName')?.value || '';
    } catch(e) {}
    
    return {
      identifier: tz,
      label: tz.replace(/_/g, ' ').split('/').reverse().join(', '),
      region: tz.split('/')[0],
      utcOffset: offset
    };
  });
  
  await fs.writeFile(path.join(PUBLIC_DIR, 'timezones.json'), JSON.stringify(zones, null, 2));
  console.log('✅ Generated timezones.json');
}

async function generateFonts() {
  const fonts = [
    { family: "Roboto", category: "sans-serif", variants: ["300", "regular", "500", "700"], subsets: ["latin", "cyrillic", "greek"] },
    { family: "Open Sans", category: "sans-serif", variants: ["300", "regular", "600", "700", "800"], subsets: ["latin", "cyrillic", "greek"] },
    { family: "Lato", category: "sans-serif", variants: ["100", "300", "regular", "700", "900"], subsets: ["latin"] },
    { family: "Montserrat", category: "sans-serif", variants: ["100", "200", "300", "regular", "500", "600", "700"], subsets: ["latin"] },
    { family: "Inter", category: "sans-serif", variants: ["100", "200", "300", "regular", "500", "600", "700", "800", "900"], subsets: ["latin", "cyrillic"] },
    { family: "Merriweather", category: "sans-serif", variants: ["300", "regular", "700", "900"], subsets: ["latin"] },
    { family: "Playfair Display", category: "serif", variants: ["regular", "500", "700", "900"], subsets: ["latin"] },
    { family: "Lora", category: "serif", variants: ["regular", "500", "600", "700"], subsets: ["latin"] },
    { family: "Fira Code", category: "monospace", variants: ["300", "regular", "500", "600", "700"], subsets: ["latin"] },
    { family: "JetBrains Mono", category: "monospace", variants: ["100", "200", "300", "regular", "500", "600", "700", "800"], subsets: ["latin", "cyrillic"] }
  ];
  await ensureDir(path.join(PUBLIC_DIR, 'fonts'));
  await fs.writeFile(path.join(PUBLIC_DIR, 'fonts', 'google.json'), JSON.stringify(fonts, null, 2));
  console.log('✅ Generated fonts/google.json');
}

async function generateIcons() {
  const icons = [
    { name: "home", tags: ["house", "building", "estate"], category: "navigation", aliases: ["house"] },
    { name: "search", tags: ["find", "magnifying", "glass", "look"], category: "navigation", aliases: ["magnifier"] },
    { name: "settings", tags: ["cog", "gear", "preferences", "options"], category: "system", aliases: ["gear"] },
    { name: "user", tags: ["person", "profile", "account", "avatar"], category: "users", aliases: ["person"] },
    { name: "mail", tags: ["envelope", "email", "message", "letter"], category: "communication", aliases: ["envelope"] },
    { name: "bell", tags: ["notification", "alert", "alarm", "sound"], category: "system", aliases: ["notification"] },
    { name: "heart", tags: ["love", "like", "favorite", "romance"], category: "ui", aliases: ["like"] },
    { name: "star", tags: ["favorite", "bookmark", "rating", "score"], category: "ui", aliases: ["favorite"] },
    { name: "check", tags: ["tick", "success", "done", "confirm"], category: "system", aliases: ["tick"] },
    { name: "x", tags: ["close", "cancel", "remove", "delete", "error"], category: "system", aliases: ["close"] }
  ];
  await ensureDir(path.join(PUBLIC_DIR, 'icons'));
  await fs.writeFile(path.join(PUBLIC_DIR, 'icons', 'lucide.json'), JSON.stringify(icons, null, 2));
  console.log('✅ Generated icons/lucide.json');
}

async function generateLorem() {
  const lorem = [
    { language: "en", variant: "short", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
    { language: "en", variant: "medium", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat." },
    { language: "en", variant: "long", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum." },
    { language: "es", variant: "medium", text: "El veloz murciélago hindú comía feliz cardillo y kiwi. La cigüeña tocaba el saxofón detrás del palenque de paja. Quiere la boca exhausta vid, kiwi, piña y fugaz jamón." },
    { language: "fr", variant: "medium", text: "Voix ambiguë d'un cœur qui au zéphyr préfère les jattes de kiwis. Portez ce vieux whisky au juge blond qui fume. La queue en trompette, le petit chien de monsieur le juge a failli me mordre." }
  ];
  await ensureDir(path.join(PUBLIC_DIR, 'lorem'));
  await fs.writeFile(path.join(PUBLIC_DIR, 'lorem', 'paragraphs.json'), JSON.stringify(lorem, null, 2));
  console.log('✅ Generated lorem/paragraphs.json');
}

async function generateBreakpoints() {
  const breakpoints = [
    { name: "sm", value: "640px", note: "Mobile devices (landscape)" },
    { name: "md", value: "768px", note: "Tablets (portrait)" },
    { name: "lg", value: "1024px", note: "Tablets (landscape) / Small laptops" },
    { name: "xl", value: "1280px", note: "Desktops / Laptops" },
    { name: "2xl", value: "1536px", note: "Large screens" }
  ];
  await fs.writeFile(path.join(PUBLIC_DIR, 'breakpoints.json'), JSON.stringify(breakpoints, null, 2));
  console.log('✅ Generated breakpoints.json');
}

async function run() {
  await ensureDir(PUBLIC_DIR);
  await generateCountries();
  await generateColors();
  await generateTimezones();
  await generateFonts();
  await generateIcons();
  await generateLorem();
  await generateBreakpoints();
}

run().catch(console.error);
