import Question from "../models/Question.js";

export const createQuestion = async (req, res) => {
  res.json(await Question.create(req.body));
};

export const getQuestions = async (req, res) => {
  res.json(await Question.find());
};
