const { isLoggedIn } = require("./middleware");
const query = require("../query");
const logger = require("../utils/logger")("profile.js");

module.exports = (app) => {
  app.post("/api/data_upload_coord", isLoggedIn, async (req, res) => {
    try {
      var errorList = [];
      //1. refined data
      let products = req.body.data.filter(
        (coord) => (coord.product_code != undefined && String(req.body.data[0].product_code).length > 0)
      ).map((coord)=>{
        return {...coord, 
          product_name: String(coord.product_name).trim(),
          product_code: String(coord.product_code).trim(),
          slot_name: String(coord.slot_name).trim(),
        }
      })

      if (products.length == 0) {
        return res.status(200).send({
          message: `there is no data to uploaded`,
          errorList: null,
        });
      }
    // 1. delete pre-defined coords
      await query.delete_coord(products.map(coord=>`'${coord.product_code}'`));

      // 2. insert coords
      for (let i = 0; i < products.length; i++) {
        let element = products[i];
        try {
          await query.create_coord(
            element.product_name,
            element.product_code,
            element.slot_name,
            element.x,
            element.y
          );
        } catch (db_error) {
          logger.error(db_error.detail || db_error.message);
          errorList.push(db_error.detail || db_error.message);
        }
      }

      if (errorList.length == 0) {
        return res.status(200).send({
          message: "success",
        });
      } else {
        return res.status(200).send({
          message: `partially uploaded (${
            req.body.data.length - errorList.length
          } out of ${req.body.data.length})\n`,
          errorList: errorList,
        });
      }
    } catch (err) {
      logger.error(`Error : ${err}`);
      return res.status(400).send(err);
    }
  });
  app.delete("/api/coord", isLoggedIn, async (req, res) => {
    try {
      const { product_code } = req.body;

      await query.delete_coord([`'${product_code}'`]);

      return res.status(200).send("success");
    } catch (err) {
      logger.error(`Error : ${err}`);
      return res.status(400).send(err);
    }
  });
};
