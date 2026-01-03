import Donation from "../models/Donation.js";

export const donate = async (req, res) => {
  res.json(await Donation.create(req.body));
};

export const getDonations = async (req, res) => {
  res.json(await Donation.find());
};
