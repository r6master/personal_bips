const {
    isLoggedIn
} = require('./middleware');
const query = require('../query');
const logger = require('../utils/logger')('profile.js');

module.exports = app => {
    app.get('/api/order_master', isLoggedIn, async (req, res) => {
        try {
            const {
                status_code
            } = req.query;
            const order_master = await query.get_order_master_by_status_code(status_code);
            return res.status(200).send(order_master.rows);
        } catch (err) {
            logger.error(`Error : ${err}`);
            return res.status(400).send(err);
        }
    });

    app.get('/api/order_master_result', isLoggedIn, async (req, res) => {
        try {
            const {
                status,
                date_code,
                order_number,
                product_code
            } = req.query;

            let response = null;

            if(status === '할당')
                response = await query.get_placement_allocation_result_by_order_number_product_code(order_number, product_code, date_code);
            else if(status === '완료')
                response = await query.get_placement_detail_by_order_number_product_code(order_number, product_code, date_code);

            return res.status(200).send({isSuccess: true, status:status, rows: response.rows});
        } catch (err) {
            logger.error(`Error : ${err}`);
            return res.status(400).send({isSuccess: false , message: err});
        }
    });

    app.delete('/api/order_master', isLoggedIn, async (req, res) => {
        try {
            let response = null;

            if(req.body.status === '할당')
                response = await query.delete_allocation_by_order_number_product_code(req.body.order_number, req.body.product_code);
            else if(req.body.status === '완료')
                response = await query.delete_placement_by_order_number_product_code(req.body.order_number, req.body.product_code);

            return res.status(200).send({isSuccess: true, message: 'success'});
        } catch (err) {
            logger.error(`Error : ${err}`);
            return res.status(400).send({isSuccess: false , message: err});
        }
    });
};