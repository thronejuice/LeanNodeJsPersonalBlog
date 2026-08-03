const fs = require('fs').promises;
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const DATA_DIR = path.join(__dirname, '../data/articles');

// Ensure data directory exists
async function ensureDir() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
  } catch (err) {
    console.error('Error creating data directory:', err);
  }
}

ensureDir();

async function getAllArticles() {
  await ensureDir();
  try {
    const files = await fs.readdir(DATA_DIR);
    const jsonFiles = files.filter(file => file.endsWith('.json'));
    
    const articles = await Promise.all(
      jsonFiles.map(async (file) => {
        const filePath = path.join(DATA_DIR, file);
        const data = await fs.readFile(filePath, 'utf-8');
        return JSON.parse(data);
      })
    );

    // Sort by publication date descending
    return articles.sort((a, b) => new Date(b.date) - new Date(a.date));
  } catch (err) {
    console.error('Error getting articles:', err);
    return [];
  }
}

async function getArticleById(id) {
  await ensureDir();
  try {
    const filePath = path.join(DATA_DIR, `${id}.json`);
    const data = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    return null;
  }
}

async function createArticle({ title, content, date }) {
  await ensureDir();
  const id = uuidv4();
  const article = {
    id,
    title,
    content,
    date: date || new Date().toISOString().split('T')[0]
  };

  const filePath = path.join(DATA_DIR, `${id}.json`);
  await fs.writeFile(filePath, JSON.stringify(article, null, 2), 'utf-8');
  return article;
}

async function updateArticle(id, { title, content, date }) {
  await ensureDir();
  const existing = await getArticleById(id);
  if (!existing) return null;

  const updatedArticle = {
    id,
    title,
    content,
    date: date || existing.date
  };

  const filePath = path.join(DATA_DIR, `${id}.json`);
  await fs.writeFile(filePath, JSON.stringify(updatedArticle, null, 2), 'utf-8');
  return updatedArticle;
}

async function deleteArticle(id) {
  await ensureDir();
  try {
    const filePath = path.join(DATA_DIR, `${id}.json`);
    await fs.unlink(filePath);
    return true;
  } catch (err) {
    return false;
  }
}

module.exports = {
  getAllArticles,
  getArticleById,
  createArticle,
  updateArticle,
  deleteArticle
};
