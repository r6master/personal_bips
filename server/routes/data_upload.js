const {
    isLoggedIn
} = require('./middleware');
const query = require('../query');
const logger = require('../utils/logger')('profile.js');

module.exports = app => {
    app.post('/api/data_upload_order', isLoggedIn, async (req, res) => {
        try {
            var errorList = []
            await query.delete_orders();

            for (let i = 0; i < req.body.data.length; i++) {
                let element = req.body.data[i];
                try {
                    await query.create_orders(element.order_number, element.product_code, element.date_code, element.project_code, element.quantity, element.date_deadline);
                } catch (db_error) {
                    logger.error(db_error.detail || db_error.message);
                    errorList.push(db_error.detail || db_error.message)
                }
            }

            if (errorList.length == 0) {
                return res.status(200).send({
                    message: 'success'
                });
            } else {
                return res.status(200).send({
                    message: `partially uploaded (${req.body.data.length - errorList.length} out of ${req.body.data.length})\n`,
                    errorList: errorList
                });
            }

        } catch (err) {
            logger.error(`Error : ${err}`);
            return res.status(400).send(err);
        }
    });

    app.post('/api/data_upload_stock', isLoggedIn, async (req, res) => {
        try {
            var errorList = []
            await query.delete_stock();

            for (let i = 0; i < req.body.data.length; i++) {
                let element = req.body.data[i];

                try {
                    await query.create_stock(element.part_code, element.warehouse_code, element.bin_code, element.warehouse_name, element.quantity, element.color, element.flux, element.vt);
                } catch (db_error) {
                    logger.error(db_error.detail || db_error.message);
                    errorList.push(db_error.detail || db_error.message)
                }
            }

            if (errorList.length == 0) {
                return res.status(200).send({
                    message: 'success'
                });
            } else {
                return res.status(200).send({
                    message: `partially uploaded (${req.body.data.length - errorList.length} out of ${req.body.data.length})\n`,
                    errorList: errorList
                });
            }

        } catch (err) {
            logger.error(`Error : ${err}`);
            return res.status(400).send(err);
        }
    });

    app.post('/api/data_upload_bom', isLoggedIn, async (req, res) => {
        try {
            var errorList = []
            await query.delete_bom();

            for (let i = 0; i < req.body.data.length; i++) {
                let element = req.body.data[i];

                try {
                    await query.create_bom(element.product_code, element.product_name, element.led, element.process, element.part_code, element.part_name, element.pkg, element.quantity, element.version, element.vendor, element.kitting_index);
                } catch (db_error) {
                    logger.error(db_error.detail || db_error.message);
                    errorList.push(db_error.detail || db_error.message)
                }
            }

            if (errorList.length == 0) {
                return res.status(200).send({
                    message: 'success'
                });
            } else {
                return res.status(200).send({
                    message: `partially uploaded (${req.body.data.length - errorList.length} out of ${req.body.data.length})\n`,
                    errorList: errorList
                });
            }

        } catch (err) {
            logger.error(`Error : ${err}`);
            return res.status(400).send(err);
        }
    });

    app.post('/api/data_upload_coord', isLoggedIn, async (req, res) => {
        try {
            var errorList = []
            // 1. delete pre-defined coords
            let product_codes = req.body.data.map(coord => `'${coord.product_code}'`);
            await query.delete_coord([...new Set(product_codes)]);

            // 2. insert coords
            for (let i = 0; i < req.body.data.length; i++) {
                let element = req.body.data[i];
                try {
                    await query.create_coord(element.product_code, element.slot_name, element.x, element.y, element.string_restriction);
                } catch (db_error) {
                    logger.error(db_error.detail || db_error.message);
                    errorList.push(db_error.detail || db_error.message)
                }
            }

            if (errorList.length == 0) {
                return res.status(200).send({
                    message: 'success'
                });
            } else {
                return res.status(200).send({
                    message: `partially uploaded (${req.body.data.length - errorList.length} out of ${req.body.data.length})\n`,
                    errorList: errorList
                });
            }

        } catch (err) {
            logger.error(`Error : ${err}`);
            return res.status(400).send(err);
        }
    });
};