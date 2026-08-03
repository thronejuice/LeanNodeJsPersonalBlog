const express = require('express');
const router = express.Router();
const articleModel = require('../models/articleModel');

// Admin Dashboard: List articles with management options
router.get('/', async (req, res) => {
  const articles = await articleModel.getAllArticles();
  res.render('admin/dashboard', { title: 'Admin Dashboard', articles });
});

// Add Article Page (Form)
router.get('/articles/new', (req, res) => {
  res.render('admin/form', { 
    title: 'Add New Article', 
    article: null, 
    action: '/admin/articles/new' 
  });
});

// Create Article Handler
router.post('/articles/new', async (req, res) => {
  const { title, content, date } = req.body;
  if (!title || !content) {
    return res.render('admin/form', { 
      title: 'Add New Article', 
      article: { title, content, date }, 
      action: '/admin/articles/new',
      error: 'Title and content are required fields.' 
    });
  }
  await articleModel.createArticle({ title, content, date });
  res.redirect('/admin');
});

// Edit Article Page (Form)
router.get('/articles/:id/edit', async (req, res) => {
  const article = await articleModel.getArticleById(req.params.id);
  if (!article) {
    return res.status(404).send('Article not found');
  }
  res.render('admin/form', { 
    title: `Edit Article: ${article.title}`, 
    article, 
    action: `/admin/articles/${article.id}/edit` 
  });
});

// Update Article Handler
router.post('/articles/:id/edit', async (req, res) => {
  const { title, content, date } = req.body;
  await articleModel.updateArticle(req.params.id, { title, content, date });
  res.redirect('/admin');
});

// Delete Article Handler
router.post('/articles/:id/delete', async (req, res) => {
  await articleModel.deleteArticle(req.params.id);
  res.redirect('/admin');
});

module.exports = router;
