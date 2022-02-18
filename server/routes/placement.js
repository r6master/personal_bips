const {
    isLoggedIn
} = require("./middleware");
const query = require("../query");
const logger = require("../utils/logger")("profile.js");

module.exports = (app) => {
    app.get("/api/placement_order_master", isLoggedIn, async (req, res) => {
        try {
            const order_master = await query.get_placement_order_master();
            return res.status(200).send(order_master.rows);
        } catch (err) {
            logger.error(`Error : ${err}`);
            return res.status(400).send(err);
        }
    });
    app.get("/api/placement_allocation_result", isLoggedIn, async (req, res) => {
        try {
            const {
                order_number,
                product_code
            } = req.query;
            const allocation_result =
                await query.get_placement_allocation_result_by_order_number_product_code(
                    order_number,
                    product_code
                );
            return res.status(200).send(allocation_result.rows);
        } catch (err) {
            logger.error(`Error : ${err}`);
            return res.status(400).send(err);
        }
    });
    app.get("/api/placement_result", isLoggedIn, async (req, res) => {
        try {
            const {
                product_code
            } = req.query;
            const placement_result = await query.get_placement_result_by_product_code(
                product_code
            );
            return res.status(200).send(placement_result.rows);
        } catch (err) {
            logger.error(`Error : ${err}`);
            return res.status(400).send(err);
        }
    });
    app.get("/api/placement_detail", isLoggedIn, async (req, res) => {
        try {
            const placement_slot = await query.get_placement_detail_by_placement_id(
                req.query.placement_id
            );

            const promise1 = function() {
                return new Promise(function(resolve, reject) {
                    const result = [];
                    placement_slot.rows.forEach(async element => {
                        let obj = {}
                        obj['quntity'] = element.quantity;
                        obj['slot'] = element.results;

                        let slot_names1 = "";
                        element.results
                            .toString()
                            .split(";")[0]
                            .split(":")
                            .forEach((element) => {
                                slot_names1 += "'" + element + "',";
                            });
                        slot_names1 = slot_names1.slice(0, -1);

                        const placement_detail_coord = await query.get_placement_detail_coord_by_product_code_slot_name(
                            element.product_code,
                            slot_names1
                        )
                        obj['coord'] = placement_detail_coord.rows;
                        result.push(obj);

                        if (result.length === placement_slot.rows.length)
                            resolve(result);
                    })


                });
            }
            //프로미스 실행
            promise1().then(function(data) {
                return res.status(200).send(data);
            }, function(err) {
                console.log(err); //아닌데
            });
        } catch (err) {
            logger.error(`Error : ${err}`);
            return res.status(400).send(err);
        }
    });
    app.get("/api/placement_bom", isLoggedIn, async (req, res) => {
        try {
            const placement_bom = await query.get_placement_bom();
            return res.status(200).send(placement_bom.rows);
        } catch (err) {
            logger.error(`Error : ${err}`);
            return res.status(400).send(err);
        }
    });
    app.get("/api/placement_execution", isLoggedIn, async (req, res) => {
        try {
            const {
                product_code,
                algorithm,
                radius,
                bin1_count,
                bin2_count,
                bin_coords,
            } = req.query;

            let coordsParam = "";

            if (bin_coords === "null") {
                const coords = await query.get_product_coord_by_product_code(
                    product_code
                );

                coords.rows.forEach((element) => {
                    coordsParam += element.slot_name + ":";
                    coordsParam += element.x + ":";
                    coordsParam += element.y + ":";
                    coordsParam += element.string_restriction + ";";
                });
            } else {
                coordsParam = bin_coords;
            }

            let paramRadius = null;
            if (isNaN(radius)) {
                paramRadius = 0;
            } else {
                paramRadius = radius;
            }

            // Use child_process.spawn method from
            // child_process module and assign it
            // to variable spawn
            var spawn = require("child_process").spawn;

            // Parameters passed in spawn -
            // 1. type_of_script
            // 2. list containing Path of the script
            //    and arguments for the script

            var process = await spawn("python3", [
                "./server/python/LED_placement.py",
                algorithm,
                paramRadius,
                bin1_count,
                bin2_count,
                coordsParam,
            ]);

            // Takes stdout data from script which executed
            // with arguments and send this data to res object
            process.stdout.on("data", async function(data) {
                if (data.includes(";")) {
                    let slot_names1 = "";
                    data
                        .toString()
                        .split(";")[0]
                        .split(":")
                        .forEach((element) => {
                            slot_names1 += "'" + element + "',";
                        });
                    slot_names1 = slot_names1.slice(0, -1);

                    let slot_names2 = "";
                    data
                        .toString()
                        .split(";")[1]
                        .split(":")
                        .forEach((element) => {
                            slot_names2 += "'" + element + "',";
                        });
                    slot_names2 = slot_names2.slice(0, -1);

                    const coords1 =
                        await query.get_product_coord_by_product_code_slot_names(
                            product_code,
                            slot_names1
                        );
                    const coords2 =
                        await query.get_product_coord_by_product_code_slot_names(
                            product_code,
                            slot_names2
                        );
                    return res.status(200).send({
                        message: "success",
                        bin1_coords: coords1.rows,
                        bin2_coords: coords2.rows,
                        radius: data.toString().split(";")[2],
                        radiusResult: data.toString().split(";")[3],
                    });
                }

                return res.status(200).send({
                    message: "error",
                    description: data.toString(),
                });
            });

            process.stderr.on("data", (data) => {
                return console.log(data.toString());
            });
        } catch (err) {
            logger.error(`Error : ${err}`);
            return res.status(400).send(err);
        }
    });

    app.post("/api/placement", isLoggedIn, async (req, res) => {
        try {
            const placement = await query.create_placement(
                req.user.id,
                req.body.order_number,
                req.body.product_code
            );

            req.body.placement.forEach(async (element) => {
                const placement_quantity1 = await query.create_placement_quantity(
                    placement.rows[0].id,
                    element.quantity
                );
                const placement_result1 = await query.create_placement_result(
                    placement_quantity1.rows[0].id,
                    element.slotStr
                );
            });
            return res.status(200).send("success");
        } catch (err) {
            logger.error(`Error : ${err}`);
            return res.status(400).send(err);
        }
    });
};