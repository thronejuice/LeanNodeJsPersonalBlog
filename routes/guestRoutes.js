const express = require('express');
const router = express.Router();
const articleModel = require('../models/articleModel');

// Home Page: List all articles
router.get('/', async (req, res) => {
  const articles = await articleModel.getAllArticles();
  res.render('guest/home', { title: 'Home - Personal Blog', articles });
});

// Single Article Page
router.get('/article/:id', async (req, res) => {
  const article = await articleModel.getArticleById(req.params.id);
  if (!article) {
    return res.status(404).render('404', { title: 'Article Not Found' });
  }
  res.render('guest/article', { title: article.title, article });
});

module.exports = router;
