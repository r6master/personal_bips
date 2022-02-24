const {
    isLoggedIn
} = require('./middleware');
const query = require('../query');
const logger = require('../utils/logger')('profile.js');

module.exports = app => {
    app.get('/api/allocation_order_master', isLoggedIn, async (req, res) => {
        try {
            const order_master = await query.get_allocation_order_master();
            return res.status(200).send(order_master.rows);
        } catch (err) {
            logger.error(`Error : ${err}`);
            return res.status(400).send(err);
        }
    });

    app.get('/api/allocation_bom', isLoggedIn, async (req, res) => {
        try {
            const {
                codes
            } = req.query;
            const bom = await query.get_allocation_bom_by_codes(JSON.parse(codes));
            return res.status(200).send(bom.rows);
        } catch (err) {
            logger.error(`Error : ${err}`);
            return res.status(400).send(err);
        }
    });

    app.get('/api/allocation_bin', isLoggedIn, async (req, res) => {
        try {
            const {
                part_codes
            } = req.query;

            let spreaded_codes = JSON.parse(part_codes).map(code=>`'${code}'`)
            
            const bin = await query.get_allocation_bin_by_part_codes(spreaded_codes);
            return res.status(200).send(bin.rows);
        } catch (err) {
            logger.error(`Error : ${err}`);
            return res.status(400).send(err);
        }
    });

    app.get('/api/allocation_stock', isLoggedIn, async (req, res) => {
        try {
            const {
                part_codes
            } = req.query;

            let spare_codes = JSON.parse(part_codes).map(code=>`'${code}'`)

            const bin = await query.get_allocation_stock_by_part_codes(spare_codes);
            return res.status(200).send(bin.rows);
        } catch (err) {
            logger.error(`Error : ${err}`);
            return res.status(400).send(err);
        }
    });

    app.post('/api/allocation', isLoggedIn, async (req, res) => {
        try {
            //1. insert allocation data (user_id)
            const allocation_result = await query.create_allocation(req.user.id);

            //2. order, product loop
            for(let i=0; i<req.body.data.orderInfo.length; i++) {
                let order = req.body.data.orderInfo[i];

                //2-1. insert order data
                const result = await query.create_allocation_order(allocation_result.rows[0].id, order.order_number, order.product_code, order.date_code);
            }

            //3. allocation result loop
            for(let i=0; i<req.body.data.binInfo.length; i++) {
                let bin = req.body.data.binInfo[i];

                //3-1. insert result data
                await query.create_allocation_result(allocation_result.rows[0].id, bin.part_code, bin.bin_code, bin.warehouse_code, bin.quantity_allocation, bin.quantity_spare);
            }
            
            return res.status(200).send("success");
        } catch (err) {
            logger.error(`Error : ${err}`);
            return res.status(400).send(err);
        }
    });

    app.get("/api/allocation_execution", isLoggedIn, async (req, res) => {
        try {
            const {
                package,
                bin1ColorCode,
                bin2ColorCode,
                bin1Count,
                bin2Count
                
            } = req.query;

            // Use child_process.spawn method from
            // child_process module and assign it
            // to variable spawn
            var spawn = require("child_process").spawn;

            // Parameters passed in spawn -
            // 1. type_of_script
            // 2. list containing Path of the script
            //    and arguments for the script

            var process = await spawn("python3", [
                "./server/python/main.py",
                package,
                bin1ColorCode,
                bin2ColorCode,
                bin1Count,
                bin2Count
            ]);

            // Takes stdout data from script which executed
            // with arguments and send this data to res object
            process.stdout.on("data", async function(data) {
                return res.status(200).send({
                    message: "success",
                    x: data.toString().split(' ')[0],
                    y: data.toString().split(' ')[1],
                });
            });

            process.stderr.on("data", (data) => {
                console.log(data.toString());
            });
        } catch (err) {
            logger.error(`Error : ${err}`);
            return res.status(400).send(err);
        }
    });
};