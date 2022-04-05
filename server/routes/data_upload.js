const { isLoggedIn } = require("./middleware");
const query = require("../query");
const logger = require("../utils/logger")("profile.js");

module.exports = (app) => {
  app.post("/api/data_upload_coord", isLoggedIn, async (req, res) => {
    try {
      var errorList = [];
      // 1. delete pre-defined coords
      let product_codes = req.body.data.map(
        (coord) => `'${coord.product_code}'`
      );
      await query.delete_coord([...new Set(product_codes)]);

      // 2. insert coords
      for (let i = 0; i < req.body.data.length; i++) {
        let element = req.body.data[i];
        try {
          if (element.product_code != undefined) {
            await query.create_coord(
              element.product_name.trim(),
              element.product_code.trim(),
              element.slot_name.trim(),
              element.x,
              element.y
            );
          }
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
};
