import Event from "../models/Event.js";

export const createEvent = async (req, res) => {
  const event = await Event.create(req.body);
  res.json(event);
};

export const getEvents = async (req, res) => {
  res.json(await Event.find());
};
