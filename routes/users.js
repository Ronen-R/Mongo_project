const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { validUser, UserModel, validLogin, createToken } = require("../models/userModel");
const { auth } = require("../middlewares/auth");

const router = express.Router();

router.get("/", async (req, res) => {
  res.json({ msg: "users work" });
});

router.get("/myInfo", auth, async (req, res) => {
  try {
    const data = await UserModel.findOne({ _id: req.tokenData._id }, { password: 0 });
    res.json({ msg: "Success", data });
  } catch (err) {
    console.log(err);
    res.status(502).json({ err, msg: "There was a problem, please try again later" });
  }
});

router.get("/userInfo", async (req, res) => {
  const token = req.header("x-api-key");
  if (!token) {
    return res.status(401).json({ err: "You must send a token to this endpoint" });
  }
  try {
    const decodeToken = jwt.verify(token, process.env.JWT_SECRET);
    const data = await UserModel.findOne({ _id: decodeToken._id }, { password: 0 });
    res.json({ msg: "Success", decodeToken, data });
  } catch (err) {
    console.log(err);
    res.status(502).json({ err, msg: "Token is invalid or expired" });
  }
});

router.post("/", async (req, res) => {
  const validBody = validUser(req.body);
  if (validBody.error) {
    return res.status(400).json(validBody.error.details);
  }
  try {
    const count = await UserModel.countDocuments({});
    const user = new UserModel(req.body);
    user.role = count === 0 ? "ADMIN" : "USER";

    user.password = await bcrypt.hash(user.password, 10);
    await user.save();
    user.password = "******";
    res.status(201).json(user);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ code: 11000, err: "Email already exists in the system" });
    }
    console.log(err);
    res.status(502).json({ err, msg: "There was an error, please try again later" });
  }
});

router.post("/login", async (req, res) => {
  const validBody = validLogin(req.body);
  if (validBody.error) {
    return res.status(400).json(validBody.error.details);
  }
  try {
    const user = await UserModel.findOne({ email: req.body.email });
    if (!user) {
      return res.status(401).json({ err: "Email not found" });
    }
    const passValid = await bcrypt.compare(req.body.password, user.password);
    if (!passValid) {
      return res.status(401).json({ err: "Password does not match" });
    }
    const token = createToken(user._id);
    res.json({ token });
  } catch (err) {
    console.log(err);
    res.status(502).json({ err, msg: "There was an error, please try again later" });
  }
});

module.exports = router;
