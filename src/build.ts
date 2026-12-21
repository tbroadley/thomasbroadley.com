import { buildBlogIndex } from "./build-blog-index";
import { buildBasicPages } from "./build-basic-pages";
import { buildPosts } from "./build-posts";
import { buildRss } from "./build-rss";
import { buildSitemap } from "./build-sitemap";
import { buildTagIndices } from "./build-tag-indices";

buildBasicPages();
buildPosts();
buildBlogIndex();
buildTagIndices();
buildRss("rss.xml", 20);
buildRss("rss.all.xml");
buildSitemap();
console.log("Done");
