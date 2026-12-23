#!/usr/bin/env node
// Scaffold a post: npm run new -- "Post title" [--topic cities]
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const topicIndex = args.findIndex((a) => a === "--topic" || a === "-t");
const topic = topicIndex === -1 ? "technology" : args[topicIndex + 1];
const title = args.filter((_, i) => i !== topicIndex && i !== topicIndex + 1).join(" ").trim();

const TOPICS = ["technology", "photography", "cities", "notes"];

if (!title) {
  console.error('Usage: npm run new -- "Post title" [--topic technology]');
  process.exit(1);
}
if (!TOPICS.includes(topic)) {
  console.error(`Unknown topic "${topic}". Expected one of: ${TOPICS.join(", ")}`);
  process.exit(1);
}

const slug = title
  .toLowerCase()
  .replace(/['']/g, "")
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-|-$/g, "");

const file = path.join(process.cwd(), "content/posts", `${slug}.mdx`);
if (fs.existsSync(file)) {
  console.error(`${path.relative(process.cwd(), file)} already exists.`);
  process.exit(1);
}

const date = new Date().toISOString().slice(0, 10);
const body = `---
title: "${title.replace(/"/g, '\\"')}"
date: "${date}"
description: ""
topic: "${topic}"
tags: []
draft: true
---

`;

fs.writeFileSync(file, body, "utf8");
console.log(`Created ${path.relative(process.cwd(), file)}`);
console.log("It is a draft: visible in `npm run dev`, excluded from the build.");
