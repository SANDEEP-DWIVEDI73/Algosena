import ApplyScholarship from "../models/ApplyScholarship.js";

export const createApply = async (req, res, next) => {
  try {
    const payload = req.body;
    const record = await ApplyScholarship.create(payload);
    res.status(201).json({ message: "ApplyScholarship entry created", record });
  } catch (error) {
    next(error);
  }
};

export const getApplies = async (req, res, next) => {
  try {
    const entries = await ApplyScholarship.findAll();
    res.status(200).json(entries);
  } catch (error) {
    next(error);
  }
};
