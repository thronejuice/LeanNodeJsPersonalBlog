const fs = require('fs').promises;
const path = require('path');

const DATA_DIR = path.join(__dirname, 'data/articles');

const seedArticles = [
  {
    id: "welcome-to-my-blog",
    title: "Welcome to My Personal Blog!",
    content: "Hello everyone! Welcome to my personal blog. Here, I'll be sharing articles on technology, software development, web application design, and my personal learning journey.\n\nThis entire blog is powered by Node.js, Express, and EJS, storing articles as simple JSON files on the local filesystem.",
    date: "2026-08-01"
  },
  {
    id: "getting-started-with-nodejs",
    title: "Getting Started with Node.js & Server-Side Rendering",
    content: "Server-side rendering (SSR) is a technique where web pages are generated on the server for each request, rather than in the browser. Using templating tools like EJS makes rendering clean, readable HTML straightforward and SEO-friendly.",
    date: "2026-08-03"
  }
];

async function seed() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  for (const article of seedArticles) {
    const filePath = path.join(DATA_DIR, `${article.id}.json`);
    await fs.writeFile(filePath, JSON.stringify(article, null, 2), 'utf-8');
  }
  console.log('Seed articles created successfully.');
}

seed();
