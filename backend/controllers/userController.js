import User from "../models/User.js";

export const createUser = async (req, res, next) => {
  try {
    const { name, mobile } = req.body;
    if (!name || !mobile) return res.status(400).json({ message: "name and mobile are required" });
    const user = await User.create({ name, mobile });
    res.status(201).json({ success: true, message: "User created successfully", user });
  } catch (error) {
    next(error);
  }
};

export const getUsers = async (req, res, next) => {
  try {
    const users = await User.findAll();
    res.status(200).json(users);
  } catch (error) {
    next(error);
  }
};
