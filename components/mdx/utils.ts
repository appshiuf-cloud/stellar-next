import fs from "fs";
import path from "path";

export type Frontmatter = Record<string, string>;

export type MDXDoc<T extends Frontmatter = Frontmatter> = {
  metadata: T;
  slug: string;
  content: string;
};

function parseFrontmatter(fileContent: string) {
  const match = /^---\s*\n([\s\S]*?)\n---/.exec(fileContent);
  const frontMatterBlock = match?.[1] ?? "";
  const content = match ? fileContent.slice(match[0].length).trim() : fileContent.trim();
  const metadata: Frontmatter = {};

  frontMatterBlock
    .trim()
    .split("\n")
    .filter(Boolean)
    .forEach((line) => {
      const separatorIndex = line.indexOf(":");
      if (separatorIndex === -1) return;
      const key = line.slice(0, separatorIndex).trim();
      const value = line
        .slice(separatorIndex + 1)
        .trim()
        .replace(/^['"](.*)['"]$/, "$1");
      metadata[key] = value;
    });

  return { metadata, content };
}

const contentRoot = path.join(process.cwd(), "content");

function getMDXData(dir: string): MDXDoc[] {
  const target = path.join(contentRoot, dir);
  if (!fs.existsSync(target)) return [];

  return fs
    .readdirSync(target)
    .filter((file) => path.extname(file) === ".mdx")
    .map((file) => {
      const { metadata, content } = parseFrontmatter(fs.readFileSync(path.join(target, file), "utf-8"));
      return { metadata, slug: path.basename(file, ".mdx"), content };
    });
}

export function sortByDateDesc<T extends MDXDoc>(docs: T[]): T[] {
  return [...docs].sort((a, b) => (new Date(a.metadata.publishedAt) > new Date(b.metadata.publishedAt) ? -1 : 1));
}

export function getUpdatePosts() {
  return getMDXData("update");
}

export function getBlogPosts() {
  return sortByDateDesc(getMDXData("blog"));
}

export function getBlogPost(slug: string) {
  return getBlogPosts().find((post) => post.slug === slug);
}

export function getCustomers() {
  return getMDXData("customers");
}

export function getCustomer(slug: string) {
  return getCustomers().find((customer) => customer.slug === slug);
}

export function getIntegrations() {
  return getMDXData("integrations");
}

export function getIntegration(slug: string) {
  return getIntegrations().find((integration) => integration.slug === slug);
}

export function getLegalPage(slug: string) {
  return getMDXData("legal").find((page) => page.slug === slug);
}
