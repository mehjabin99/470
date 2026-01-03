import Article from "../models/Article.js";

export const createArticle = async (req, res) => {
  const article = await Article.create(req.body);
  res.json(article);
};

export const getArticles = async (req, res) => {
  const articles = await Article.find();
  res.json(articles);
};
