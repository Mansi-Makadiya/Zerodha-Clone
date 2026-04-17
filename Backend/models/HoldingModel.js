const { model } = require("mongoose");
const { holdingsSchema } = require('../schemas/holdingsSchema');

const HoldingsModel = new model("holding" , holdingsSchema);

module.exports = { HoldingsModel };