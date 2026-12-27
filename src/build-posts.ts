import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "fs";
import * as globby from "globby";
import { basename } from "path";

import { getPostAndTagData } from "./post-data";
import { render } from "./render";

export function buildPosts() {
  const [posts] = getPostAndTagData();
  const template = readFileSync("templates/post.html", "utf8");

  for (const data of posts) {
    // Escape "<" so that a title can't close the surrounding script tag
    const titleJson = JSON.stringify(data.title).replace(/</g, "\\u003c");
    const renderedPost = render(template, { ...data, titleJson });

    const { path } = data;

    const folderPath = `docs/blog/${path}`;
    try {
      mkdirSync(folderPath);
    } catch (e) {
      // Ignore: folder already exists
    }

    writeFileSync(`${folderPath}/index.html`, renderedPost);

    // Write Markdown version if bodyMd exists
    if (data.bodyMd) {
      const markdownContent = `# ${data.title}\n\n${data.bodyMd}`;
      writeFileSync(`docs/blog/${path}.md`, markdownContent);
    }

    const files = globby.sync(`blog/posts/${path}/*`);

    for (const file of files) {
      if (file.endsWith("/index.yml")) continue;

      copyFileSync(file, `${folderPath}/${basename(file)}`);
    }
  }
}
