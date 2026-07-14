import { mkdir, stat, writeFile } from "node:fs/promises";
import { join } from "node:path";

const outputDir = join(process.cwd(), "assets", "images");

const images = [
  {
    id: "skyline",
    filename: "macau-skyline.jpg",
    title: "Macau skyline 2013 (panorama)",
    artist: "Mimihitam",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    sourcePage:
      "https://commons.wikimedia.org/wiki/File:Macau_skyline_2013_(panorama).JPG",
    downloadUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Macau_skyline_2013_%28panorama%29.JPG/1920px-Macau_skyline_2013_%28panorama%29.JPG",
  },
  {
    id: "ruins",
    filename: "ruins-st-paul.jpg",
    title: "Ruins of Saint Paul's, Macau",
    artist: "Ank Kumar",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourcePage:
      "https://commons.wikimedia.org/wiki/File:Ruins_of_Saint_Paul%27s,_Macau_(Ank_Kumar)_03.jpg",
    downloadUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Ruins_of_Saint_Paul%27s%2C_Macau_%28Ank_Kumar%29_03.jpg/1920px-Ruins_of_Saint_Paul%27s%2C_Macau_%28Ank_Kumar%29_03.jpg",
  },
  {
    id: "senado",
    filename: "senado-square.jpg",
    title: "Macau - Senado Square",
    artist: "kewl",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    sourcePage:
      "https://commons.wikimedia.org/wiki/File:Macau_-_Senado_Square.jpg",
    downloadUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Macau_-_Senado_Square.jpg/1920px-Macau_-_Senado_Square.jpg",
  },
  {
    id: "ama",
    filename: "ama-temple.jpg",
    title: "A-Ma Temple, Macau, built 1488 (25)",
    artist: "Richard Mortel",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    sourcePage:
      "https://commons.wikimedia.org/wiki/File:A-Ma_Temple,_Macau,_built_1488_(25)_(32815550296).jpg",
    downloadUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/A-Ma_Temple%2C_Macau%2C_built_1488_%2825%29_%2832815550296%29.jpg/1920px-A-Ma_Temple%2C_Macau%2C_built_1488_%2825%29_%2832815550296%29.jpg",
  },
  {
    id: "taipa",
    filename: "taipa-houses.jpg",
    title: "Taipa Houses Museum",
    artist: "lienyuan lee",
    license: "CC BY 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
    sourcePage:
      "https://commons.wikimedia.org/wiki/File:Taipa_Houses_Museum_%E5%87%BC%E4%BB%94%E4%BD%8F%E5%AE%85%E5%BC%8F%E5%8D%9A%E7%89%A9%E9%A4%A8_-_panoramio_(4).jpg",
    downloadUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Taipa_Houses_Museum_%E5%87%BC%E4%BB%94%E4%BD%8F%E5%AE%85%E5%BC%8F%E5%8D%9A%E7%89%A9%E9%A4%A8_-_panoramio_%284%29.jpg/1920px-Taipa_Houses_Museum_%E5%87%BC%E4%BB%94%E4%BD%8F%E5%AE%85%E5%BC%8F%E5%8D%9A%E7%89%A9%E9%A4%A8_-_panoramio_%284%29.jpg",
  },
  {
    id: "tower",
    filename: "macau-tower.jpg",
    title: "Macau General 3",
    artist: "Adefranza",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    sourcePage:
      "https://commons.wikimedia.org/wiki/File:Macau_General_3.jpg",
    downloadUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Macau_General_3.jpg/1920px-Macau_General_3.jpg",
  },
  {
    id: "felicidade",
    filename: "rua-felicidade.jpg",
    title: "Rua da Felicidade, Macau",
    artist: "Kamfutiam Georgez",
    license: "CC0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    sourcePage:
      "https://commons.wikimedia.org/wiki/File:MC_Macau_Peninsula_1359pm_old_zone_%E7%A6%8F%E9%9A%86%E6%96%B0%E8%A1%97_Rua_da_Felicidade_November_2023_R12S_29.jpg",
    downloadUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/MC_Macau_Peninsula_1359pm_old_zone_%E7%A6%8F%E9%9A%86%E6%96%B0%E8%A1%97_Rua_da_Felicidade_November_2023_R12S_29.jpg/1920px-MC_Macau_Peninsula_1359pm_old_zone_%E7%A6%8F%E9%9A%86%E6%96%B0%E8%A1%97_Rua_da_Felicidade_November_2023_R12S_29.jpg",
  },
  {
    id: "night",
    filename: "macau-night.jpg",
    title: "Macau skyline by night",
    artist: "Rene",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    sourcePage:
      "https://commons.wikimedia.org/wiki/File:Macau_skyline_by_night.jpg",
    downloadUrl:
      "https://upload.wikimedia.org/wikipedia/commons/3/3d/Macau_skyline_by_night.jpg",
  },
];

async function download(image) {
  const destination = join(outputDir, image.filename);

  try {
    const existing = await stat(destination);
    if (existing.size > 0) return { ...image, bytes: existing.size };
  } catch {
    // Missing files continue into the download loop.
  }

  for (let attempt = 1; attempt <= 4; attempt += 1) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 45_000);

    try {
      const response = await fetch(image.downloadUrl, {
        signal: controller.signal,
        headers: { "User-Agent": "MacauTravelSite/1.0 (local portfolio build)" },
      });
      if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}`);
      }
      const bytes = Buffer.from(await response.arrayBuffer());
      await writeFile(destination, bytes);
      return { ...image, bytes: bytes.length };
    } catch (error) {
      if (attempt === 4) throw error;
      await new Promise((resolve) => setTimeout(resolve, attempt * 5_000));
    } finally {
      clearTimeout(timeout);
    }
  }
}

await mkdir(outputDir, { recursive: true });
const downloaded = [];

for (const image of images) {
  try {
    const result = await download(image);
    downloaded.push(result);
    console.log(`Downloaded ${image.filename} (${result.bytes} bytes)`);
  } catch (error) {
    console.error(`Failed ${image.filename}: ${error.message}`);
  }
  await new Promise((resolve) => setTimeout(resolve, 2_000));
}

await writeFile(
  join(outputDir, "credits.json"),
  `${JSON.stringify(downloaded, null, 2)}\n`,
  "utf8",
);

if (downloaded.length !== images.length) {
  process.exitCode = 1;
}
