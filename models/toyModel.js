const mongoose = require("mongoose");
const Joi = require("joi");

const toySchema = new mongoose.Schema({
  name: String,
  info: String,
  category: String,
  img_url: String,
  price: Number,
  user_id: String
}, { timestamps: true });

exports.ToyModel = mongoose.model("toys", toySchema);

exports.validateToy = (_body) => {
  const joiSchema = Joi.object({
    name: Joi.string().min(2).max(100).required(),
    info: Joi.string().min(2).max(500).required(),
    category: Joi.string().min(2).max(100).required(),
    img_url: Joi.string().uri().required(),
    price: Joi.number().min(1).max(9999).required()
  });
  return joiSchema.validate(_body);
};