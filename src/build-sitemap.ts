import { writeFileSync } from "fs";

import { getPostAndTagData } from "./post-data";

const WEBSITE_URL = "https://thomasbroadley.com";

function toDate(value: string) {
  return new Date(`${value} 00:00-0500`).toISOString().slice(0, 10);
}

export function buildSitemap() {
  const posts = getPostAndTagData()[0].filter(({ isDraft }) => !isDraft);

  const urls: { loc: string; lastmod?: string }[] = [
    { loc: `${WEBSITE_URL}/` },
    { loc: `${WEBSITE_URL}/blog/` },
    ...posts.map(({ path, createdAt, lastModified }) => ({
      loc: `${WEBSITE_URL}/blog/${path}/`,
      lastmod: toDate(lastModified ?? createdAt),
    })),
  ];

  const xml = [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...urls.map(
      ({ loc, lastmod }) =>
        `  <url><loc>${loc}</loc>${
          lastmod ? `<lastmod>${lastmod}</lastmod>` : ""
        }</url>`
    ),
    `</urlset>`,
    ``,
  ].join("\n");

  writeFileSync("docs/sitemap.xml", xml);
}
