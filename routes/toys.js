const express = require("express");
const { ToyModel, validateToy } = require("../models/toyModel");
const { auth } = require("../middlewares/auth");
const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const perPage = req.query.perPage || 10;
    const page = req.query.page || 1;
    const data = await ToyModel.find({})
      .limit(perPage)
      .skip((page - 1) * perPage);
    res.json(data);
  } catch (err) {
    console.log(err);
    res.status(502).json({ err, msg: "There error , try again later" });
  }
});

router.get("/search", async (req, res) => {
  try {
    const search = req.query.s;
    const searchExp = new RegExp(search, "i");
    const data = await ToyModel.find({
      $or: [{ name: searchExp }, { info: searchExp }],
    });
    res.json(data);
  } catch (err) {
    console.log(err);
    res.status(502).json({ err, msg: "There error , try again later" });
  }
});

router.get("/category/:catname", async (req, res) => {
  try {
    const catname = req.params.catname;
    const data = await ToyModel.find({ category: catname });
    res.json(data);
  } catch (err) {
    console.log(err);
    res.status(502).json({ err, msg: "There error , try again later" });
  }
});

router.get("/prices", async (req, res) => {
  try {
    const min = req.query.min || 0;
    const max = req.query.max || 9999;
    const data = await ToyModel.find({ price: { $gte: min, $lte: max } });
    res.json(data);
  } catch (err) {
    console.log(err);
    res.status(502).json({ err, msg: "error , try again!" });
  }
});

router.get("/single/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const data = await ToyModel.findOne({ _id: id });
    res.json(data);
  } catch (err) {
    console.log(err);
    res.status(502).json({ err, msg: "error , try again!" });
  }
});

router.get("/count", async (req, res) => {
  try {
    const count = await ToyModel.countDocuments({});
    res.json({ count });
  } catch (err) {
    console.log(err);
    res.status(502).json({ err, msg: "error , try again!" });
  }
});

router.post("/", auth, async (req, res) => {
  const validBody = validateToy(req.body);
  if (validBody.error) {
    return res.status(400).json(validBody.error.details);
  }
  try {
    const toy = new ToyModel(req.body);
    toy.user_id = req.tokenData._id;
    await toy.save();
    res.status(201).json(toy);
  } catch (err) {
    console.log(err);
    res.status(502).json({ err, msg: "error , try again!" });
  }
});

router.put("/:id", auth, async (req, res) => {
  const validBody = validateToy(req.body);
  if (validBody.error) {
    return res.status(400).json(validBody.error.details);
  }
  try {
    const id = req.params.id;
    const data = await ToyModel.updateOne(
      { _id: id, user_id: req.tokenData._id },
      req.body
    );
    res.json(data);
  } catch (err) {
    console.log(err);
    res.status(502).json({ err, msg: "error , try again!"});
  }
});

router.delete("/:id", auth, async (req, res) => {
  try {
    const id = req.params.id;
    const data = await ToyModel.deleteOne({
      _id: id,
      user_id: req.tokenData._id,
    });
    res.json(data);
  } catch (err) {
    console.log(err);
    res.status(502).json({ err, msg: "error , try again!" });
  }
});

module.exports = router;
