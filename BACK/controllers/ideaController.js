import Idea from "../models/Idea.js";

export const createIdea = async (req, res) => {
  res.json(await Idea.create(req.body));
};

export const getIdeas = async (req, res) => {
  res.json(await Idea.find());
};
