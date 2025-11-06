import GetScholarship from "../models/GetScholarship.js";

export const createGetScholarship = async (req, res, next) => {
  try {
    const payload = req.body;
    const record = await GetScholarship.create(payload);
    res.status(201).json({ message: "GetScholarship entry created", record });
  } catch (error) {
    next(error);
  }
};

export const getAllGetScholarship = async (req, res, next) => {
  try {
    const entries = await GetScholarship.findAll();
    res.status(200).json(entries);
  } catch (error) {
    next(error);
  }
};
