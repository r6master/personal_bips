const {
    Pool
} = require("pg");
const keys = require("../config/keys");
const pool = new Pool({
    host: keys.db_host,
    port: keys.db_port,
    user: keys.db_username,
    password: keys.db_password,
    database: keys.database,
});

String.prototype.format = function() {
    return [...arguments].reduce(
        (pattern, value) => pattern.replace(/%s/, value),
        this
    );
};

const query = {
    get_user_by_key: (key, value) =>
        pool.query(
            `SELECT id, first_name, last_name, email, password, title, telephone, is_email_auth, is_approved, is_system_admin FROM users WHERE ${key} = $1`,
            [value]
        ),
    create_user: (email, password, first_name, last_name) =>
        pool.query(
            "INSERT INTO users (email, password, first_name, last_name) VALUES ($1, $2, $3, $4) RETURNING (email, password, first_name, last_name)",
            [email, password, first_name, last_name]
        ),
    delete_user_account: (id) =>
        pool.query("DELETE FROM users WHERE id = $1", [id]),
    update_user_info: (id, first_name, last_name, title, telephone) =>
        pool.query(
            "UPDATE users SET first_name = $2, last_name = $3, title = $4, telephone = $5 WHERE id = $1",
            [id, first_name, last_name, title, telephone]
        ),
    update_user_password: (password, id) =>
        pool.query("UPDATE users SET password = $1 WHERE id = $2", [password, id]),
    check_if_verified_email: (email) =>
        pool.query("SELECT is_email_auth FROM users WHERE email = $1", [email]),
    verify_user_email: (email) =>
        pool.query("UPDATE users SET is_email_auth = TRUE WHERE email = $1", [
            email,
        ]),

    create_bom: (
            product_code,
            product_name,
            led,
            process,
            part_code,
            part_name,
            package,
            quantity,
            version,
            vendor,
            kitting_index
        ) =>
        pool.query(
            "INSERT INTO bom (product_code, product_name, led, process,part_code,part_name,package,quantity,version, vendor, kitting_index) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) RETURNING (product_code, product_name, led, process,part_code,part_name,package,quantity,version, vendor, kitting_index)",
            [
                product_code,
                product_name,
                led,
                process,
                part_code,
                part_name,
                package,
                quantity,
                version,
                vendor,
                kitting_index,
            ]
        ),

    create_orders: (
            order_number,
            product_code,
            date_code,
            project_code,
            quantity,
            date_deadline
        ) =>
        pool.query(
            "INSERT INTO orders (order_number, product_code, date_code, project_code, quantity, date_deadline) VALUES ($1, $2, $3, $4, $5, $6) RETURNING (order_number, product_code, date_code, project_code, quantity, date_deadline)",
            [
                order_number,
                product_code,
                date_code,
                project_code,
                quantity,
                date_deadline,
            ]
        ),

    create_stock: (
            part_code,
            warehouse_code,
            bin_code,
            warehouse_name,
            quantity,
            color,
            flux,
            vf
        ) =>
        pool.query(
            "INSERT INTO stock (part_code, warehouse_code, bin_code, warehouse_name, quantity, color, flux, vf) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING (part_code, warehouse_code, bin_code, warehouse_name, quantity, color, flux, vf)",
            [
                part_code,
                warehouse_code,
                bin_code,
                warehouse_name,
                quantity,
                color,
                flux,
                vf,
            ]
        ),

    update_bom: (part_code, kitting_index) =>
        pool.query("UPDATE bom SET kitting_index = $1 WHERE part_code = $2", [
            kitting_index,
            part_code,
        ]),
    create_coord: (product_code, slot_name, x, y, string_restriction) =>
        pool.query(
            "INSERT INTO product_coord (product_code, slot_name, x, y, string_restriction) VALUES ($1, $2, $3, $4, $5);",
            [product_code, slot_name, x, y, string_restriction]
        ),
    delete_coord: (product_codes) =>
        pool.query(`
                DELETE FROM product_coord
                WHERE product_code IN (${product_codes})
            `),
    get_order_master_by_status_code: (status_code) => {
        let whereSql = "";
        switch (status_code) {
            case "신규": //new
                whereSql += "AND PL.order_number IS NULL AND AO.order_number IS NULL";
                break;

            case "할당": //allocated
                whereSql +=
                    "AND AO.order_number IS NOT NULL AND PL.order_number IS NULL";
                break;

            case "완료": //placed
                whereSql +=
                    "AND AO.order_number IS NOT NULL AND PL.order_number IS NOT NULL";
                break;

            default:
                break;
        }

        let sql =
            `SELECT OD.date_code,
                          OD.order_number,
                          OD.product_code,
                          OD.project_code,
                          BM.product_name,
                          OD.product_code,
                          OD.quantity                   AS quantity_order,
                          OD.date_deadline,
                          BM.process,
                          BM.package,
                          BM.part_code,
                          BM.quantity                   AS quantity_bom,
                          ( OD.quantity * BM.quantity ) AS quantity_total,
                          CASE
                          WHEN PL.order_number IS NOT NULL THEN '완료'
                          WHEN AO.order_number IS NOT NULL THEN '할당'
                          ELSE '신규'
                          END                           AS status
                  FROM   orders AS OD
                  JOIN (
                    SELECT product_code, product_name, package, process, part_code, quantity
                    FROM bom
                    GROUP BY product_code, product_name, package, process, part_code, quantity
                  ) AS BM
                          ON OD.product_code = BM.product_code
                          LEFT OUTER JOIN (
                            SELECT order_number, product_code, date_code
                              FROM allocation_order
                              GROUP BY order_number, product_code, date_code
                          ) AS AO
                              ON OD.order_number = AO.order_number
                              AND OD.product_code = AO.product_code
                              AND OD.date_code = AO.date_code
                            LEFT OUTER JOIN (
                                SELECT order_number, product_code 
                                FROM placement
                                GROUP BY order_number, product_code
                            ) AS PL
                                ON OD.order_number = PL.order_number
                                AND OD.product_code = PL.product_code
                  WHERE 1=1 ` +
            whereSql +
            ` ORDER  BY OD.date_code,
                          OD.order_number`;
        return pool.query(sql);
    },

    delete_allocation_by_order_number_product_code: (
            order_number,
            product_code
        ) =>
        pool.query(
            `DELETE FROM allocation
                    WHERE id IN
                    (
                      SELECT AO.allocation_id AS allocation_id
                      FROM allocation_order AS AO
                      WHERE order_number = $1 AND product_code = $2
                    )`,
            [order_number, product_code]
        ),

    delete_placement_by_order_number_product_code: (order_number, product_code) =>
        pool.query(
            `DELETE FROM placement
                    WHERE order_number = $1 AND product_code = $2`,
            [order_number, product_code]
        ),

    delete_bom: () => pool.query("delete from bom"),

    delete_orders: () => pool.query("delete from orders"),

    delete_stock: () => pool.query("delete from stock"),

    get_order_master: () =>
        pool.query(
            `SELECT OD.date_code,
                    OD.order_number,
                    OD.product_code,
                    OD.project_code,
                    BM.product_name,
                    OD.quantity                   AS quantity_order,
                    OD.date_deadline,
                    BM.process,
                    BM.package,
                    BM.part_code,
                    BM.quantity                   AS quantity_bom,
                    ( OD.quantity * BM.quantity ) AS quantity_total,
                    CASE
                    WHEN PL.order_number IS NOT NULL THEN 'placemented'
                    WHEN AO.order_number IS NOT NULL THEN 'allocated'
                    ELSE NULL
                    END                           AS status
            FROM   orders AS OD
            JOIN (
              SELECT product_code, product_name, package, process, part_code, quantity
              FROM bom
              GROUP BY product_code, product_name, package, process, part_code, quantity
            ) AS BM
                    ON OD.product_code = BM.product_code
                    LEFT OUTER JOIN (
                        SELECT order_number, product_code 
                            FROM allocation_order
                            GROUP BY order_number, product_code
                        ) AS AO
                            ON OD.order_number = AO.order_number
                            AND OD.product_code = AO.product_code
                        LEFT OUTER JOIN (
                            SELECT order_number, product_code 
                            FROM placement
                            GROUP BY order_number, product_code
                        ) AS PL
                            ON OD.order_number = PL.order_number
                            AND OD.product_code = PL.product_code
            ORDER  BY OD.date_code,
                    OD.order_number `
        ),
    get_allocation_order_master: () =>
        pool.query(
            `SELECT OD.product_code,
                    OD.date_code,
                    OD.order_number,
                    OD.project_code,
                    BM.product_name,
                    OD.quantity                   AS quantity_order,
                    OD.date_deadline,
                    BM.package,
                    BM.part_code,
                    BM.quantity                   AS quantity_bom,
                    ( OD.quantity * BM.quantity ) AS quantity_total,
                    BM.product_name
            FROM   orders AS OD
            JOIN (
              SELECT product_code, product_name, package, process, part_code, quantity
              FROM bom
              GROUP BY product_code, product_name, package, process, part_code, quantity
            ) AS BM
                    ON OD.product_code = BM.product_code
                    LEFT OUTER JOIN (
                        SELECT order_number, product_code 
                            FROM allocation_order
                            GROUP BY order_number, product_code
                        ) AS AO
                            ON OD.order_number = AO.order_number
                            AND OD.product_code = AO.product_code
                        LEFT OUTER JOIN (
                            SELECT order_number, product_code 
                            FROM placement
                            GROUP BY order_number, product_code
                        ) AS PL
                            ON OD.order_number = PL.order_number
                            AND OD.product_code = PL.product_code
            WHERE
            -- display not allocated nor placed order only
            PL.order_number IS NULL
            AND AO.order_number IS NULL
            ORDER  BY OD.date_code,
                    OD.order_number `
        ),
    get_allocation_bom_by_codes: (codes) => {
        let whereQuery = ``;
        codes.forEach((element) => {
            if (whereQuery !== ``) whereQuery = whereQuery + " OR ";

            whereQuery =
                whereQuery +
                `(OD.order_number = '` +
                element.order_number +
                `' AND OD.product_code = '` +
                element.product_code +
                `' AND BM.part_code = '` +
                element.part_code +
                `')`;
        });

        return pool.query(
            `SELECT BM.product_code,
                    BM.product_name,
                    BM.led,
                    BM.process,
                    BM.version,
                    BM.package,
                    BM.part_code
            FROM   orders AS OD
                    JOIN bom AS BM
                    ON OD.product_code = BM.product_code
            WHERE ` + whereQuery
        );
    },
    get_allocation_bin_by_part_codes: (part_codes) =>
        pool.query(
            `SELECT
                ST.bin_code, sum(ST.quantity) AS quantity, max(BM.vendor) AS vendor, max(BM.package) AS package, 
                max(ST.color) AS color, max(ST.flux) AS flux, max(ST.vf) AS vf, max(KT.kitting_rule) AS kitting_rule
            FROM stock AS ST
                JOIN bom AS BM
                ON ST.part_code = BM.part_code
                JOIN kitting_map AS KT
                ON BM.vendor = KT.vendor AND BM.kitting_index = KT.kitting_index AND BM.led = KT.package
            WHERE 
                BM.package IN (
                    -- Get related package
                    SELECT distinct(package)
                    FROM bom
                    -- ATTN : ENUMERATE WHERE CLAUSE
                    WHERE part_code IN (` + part_codes + `)
                )
            GROUP BY ST.bin_code
            ORDER BY flux asc, vf asc, ST.bin_code`
        ),
    get_allocation_stock_by_part_codes: (part_codes) =>
        pool.query(
            `SELECT ST.part_code,
            ST.part_name,
            ST.warehouse_code,
            ST.warehouse_name,
            ST.bin_code,
            CASE
              WHEN AR.allocation_quantity IS NULL THEN ST.quantity
              ELSE ST.quantity - AR.allocation_quantity
            END AS quantity,
            ST.quantity_allocation,
            ST.quantity_spare,
            ST.vendor,
            ST.package,
            ST.color,
            ST.flux,
            ST.vf,
            ST.kitting_index,
            ST.kitting_rule
     FROM   (SELECT Max(BM.part_code)      AS part_code,
                    Max(BM.part_name)      AS part_name,
                    ST.warehouse_code,
                    Max(ST.warehouse_name) AS warehouse_name,
                    ST.bin_code,
                    Sum(ST.quantity)       AS quantity,
                    NULL                   AS quantity_allocation,
                    NULL                   AS quantity_spare,
                    Max(BM.vendor)         AS vendor,
                    Max(BM.package)        AS package,
                    Max(ST.color)          AS color,
                    Max(ST.flux)           AS flux,
                    Max(ST.vf)             AS vf,
                    Max(BM.kitting_index)  AS kitting_index,
                    Max(KT.kitting_rule)   AS kitting_rule
             FROM   stock AS ST
                    JOIN bom AS BM
                      ON ST.part_code = BM.part_code
                    JOIN kitting_map AS KT
                      ON BM.vendor = KT.vendor
                         AND BM.kitting_index = KT.kitting_index
             WHERE  BM.package IN (
                                  -- Get related package
                                  SELECT DISTINCT( package )
                                   FROM   bom
                                   -- ATTN : ENUMERATE WHERE CLAUSE
                                   WHERE  part_code IN ( ` +part_codes + ` ))
             GROUP  BY ST.bin_code,
                       ST.warehouse_code
             ORDER  BY ST.warehouse_code) AS ST
            LEFT OUTER JOIN (SELECT part_code,
                                    warehouse_code,
                                    bin_code,
                                    quantity + spare_quantity AS allocation_quantity
                             FROM   allocation_result) AS AR
                         ON ST.part_code = AR.part_code
                            AND ST.warehouse_code = AR.warehouse_code
                            AND ST.bin_code = AR.bin_code `
        ),

    get_placement_order_master: () =>
        pool.query(
            `SELECT OD.product_code,
                    OD.date_code,
                    OD.order_number,
                    OD.project_code,
                    BM.product_name,
                    OD.quantity                   AS quantity_order,
                    OD.date_deadline,
                    BM.package,
                    BM.part_code,
                    BM.quantity                   AS quantity_bom,
                    ( OD.quantity * BM.quantity ) AS quantity_total
            FROM   orders AS OD
            JOIN (
              SELECT product_code, product_name, package, process, part_code, quantity
              FROM bom
              GROUP BY product_code, product_name, package, process, part_code, quantity
            ) AS BM
                    ON OD.product_code = BM.product_code
                    LEFT OUTER JOIN (
                        SELECT order_number, product_code 
                            FROM allocation_order
                            GROUP BY order_number, product_code
                        ) AS AO
                            ON OD.order_number = AO.order_number
                            AND OD.product_code = AO.product_code
                        LEFT OUTER JOIN (
                            SELECT order_number, product_code 
                            FROM placement
                            GROUP BY order_number, product_code
                        ) AS PL
                            ON OD.order_number = PL.order_number
                            AND OD.product_code = PL.product_code
            WHERE
            -- display allocated and not placed order only
            AO.order_number IS NOT NULL
            AND PL.order_number IS NULL
            ORDER  BY OD.date_code,
                    OD.order_number `
        ),
    get_placement_bom: () =>
        pool.query(
            `SELECT BM.product_name,
            BM.product_code,
            BM.led,
            BM.process,
            BM.part_code,
            BM.part_name,
            BM.quantity,
            BM.package,
            BM.kitting_index,
            KM.kitting_rule,
            BM.version,
            BM.vendor
     FROM   bom BM
     LEFT OUTER JOIN kitting_map KM
        ON BM.vendor = KM.vendor
            AND Split_part(Replace(BM.package, '[', ''), ']', 2) =
                KM.package
            AND BM.kitting_index = KM.kitting_index `
        ),
    get_placement_allocation_result_by_order_number_product_code: (
            order_number,
            product_code
        ) =>
        pool.query(
            `SELECT 
                BM.part_code, BM.part_name,
                AR.bin_code, ST.warehouse_code, ST.warehouse_name,
                (OD.quantity * BM.quantity) AS quantity_total, AR.quantity, AR.spare_quantity,
                BM.vendor, BM.package, ST.vf, ST.flux, ST.color, KT.kitting_index, KT.kitting_rule
            FROM allocation_order AS AO
            JOIN allocation_result AS AR
                ON AO.allocation_id = AR.allocation_id
            JOIN orders AS OD
                ON OD.order_number = AO.order_number AND OD.product_code = AO.product_code
            JOIN stock AS ST
                ON  AR.part_code = ST.part_code AND AR.bin_code = ST.bin_code AND AR.warehouse_code = ST.warehouse_code
            JOIN (
                SELECT part_code, part_name, vendor, package, quantity, kitting_index, product_code
                FROM bom
                GROUP BY part_code, part_name, vendor, package, quantity, kitting_index, product_code
            ) AS BM
                ON AR.part_code = BM.part_code AND AO.product_code = BM.product_code
            JOIN kitting_map AS KT
                ON BM.vendor = KT.vendor AND BM.kitting_index = KT.kitting_index
            WHERE AO.order_number = $1 AND AO.product_code = $2`,
            [order_number, product_code]
        ),
    get_placement_result_by_product_code: (product_code) =>
        pool.query(
            `SELECT id,
                bin_list
                FROM   (
                        SELECT   Row_number() OVER (partition BY bin_list ORDER BY date_placement DESC) AS rownum,
                                id,
                                bin_list
                        FROM    (
                                        SELECT   inner_table.id,
                                                    array_to_string(array_agg(quantity order BY quantity ASC), ':') AS bin_list,
                                                    inner_table.                                                       date_placement
                                        FROM     (
                                                        SELECT pl.id,
                                                                pq.id AS quantity_id,
                                                                pq.quantity,
                                                                pl.date_placement
                                                        FROM   placement          AS pl
                                                        JOIN   placement_quantity AS pq
                                                        ON     pl.id = pq.placement_id
                                                        WHERE  product_code = $1 ) AS inner_table
                                        GROUP BY inner_table.id,
                                                    inner_table.date_placement ) AS data) AS result
                WHERE  rownum = 1`,
            [product_code]
        ),
    get_placement_detail_by_order_number_product_code: (
            order_number,
            product_code
        ) =>
        pool.query(
            `SELECT PQ.quantity,
          PR.results
  FROM   placement AS PL
          JOIN placement_quantity AS PQ
          ON PL.id = PQ.placement_id
          JOIN placement_result AS PR
          ON PQ.id = PR.placement_qty_id
  WHERE  order_number = $1
          AND product_code = $2`,
            [order_number, product_code]
        ),
    get_placement_detail_by_placement_id: (placement_id) =>
        pool.query(
            `SELECT 
                    PL.product_code,
                    PQ.quantity,
                    PR.results
                FROM   placement AS PL
                        JOIN placement_quantity AS PQ
                        ON PL.id = PQ.placement_id
                        JOIN placement_result AS PR
                        ON PQ.id = PR.placement_qty_id
                WHERE  PL.id = $1 
                ORDER BY PQ.quantity ASC`,
            [placement_id]
        ),
    get_placement_detail_coord_by_product_code_slot_name: (
            product_code,
            slot_name
        ) =>
        pool.query(
            `SELECT x,
                        y
                FROM   product_coord
                WHERE  product_code = $1
                        AND slot_name in (` +
            slot_name +
            ")",
            [product_code]
        ),

    get_product_coord_by_product_code: (product_code) =>
        pool.query(
            `SELECT pc.product_code,
                    pc.slot_name,
                    pc.x,
                    pc.y,
                    pc.string_restriction
            FROM   product_coord AS pc
            WHERE  product_code = $1`,
            [product_code]
        ),

    get_product_coord_by_product_code_slot_names: (product_code, slot_names) =>
        pool.query(
            `SELECT pc.product_code,
                    pc.slot_name,
                    pc.x,
                    pc.y,
                    pc.string_restriction
            FROM   product_coord AS pc
            WHERE  product_code = $1 and slot_name in (` +
            slot_names +
            ")",
            [product_code]
        ),

    create_placement: (user_id, order_number, product_code) =>
        pool.query(
            `INSERT INTO placement(user_id, order_number, product_code)
        VALUES  ($1, $2, $3) RETURNING (id)`,
            [user_id, order_number, product_code]
        ),
    create_placement_quantity: (placement_id, quantity) =>
        pool.query(
            `INSERT INTO placement_quantity(placement_id, quantity)
        VALUES  ($1, $2) RETURNING (id)`,
            [placement_id, quantity]
        ),
    create_placement_result: (placement_qty_id, results) =>
        pool.query(
            `INSERT INTO placement_result(placement_qty_id, results)
        VALUES  ($1, $2) RETURNING (id)`,
            [placement_qty_id, results]
        ),
    create_allocation: (user_id) =>
        pool.query(
            `INSERT INTO allocation
                      (user_id)
           VALUES      ($1) RETURNING (id)`,
            [user_id]
        ),
    create_allocation_order: (allocation_id, order_number, product_code, date_code) =>
        pool.query(
            `INSERT INTO allocation_order
                        (allocation_id,
                        order_number,
                        product_code, date_code)
            VALUES      ($1, $2, $3, $4) RETURNING(id)`,
            [allocation_id, order_number, product_code, date_code]
        ),
    create_allocation_result: (
            allocation_id,
            part_code,
            bin_code,
            warehouse_code,
            quantity,
            spare_quantity
        ) =>
        pool.query(
            `INSERT INTO allocation_result
                        (allocation_id,
                        part_code,
                        bin_code,
                        warehouse_code,
                        quantity,
                        spare_quantity)
            VALUES      ($1, $2, $3, $4, $5, $6)`,
            [
                allocation_id,
                part_code,
                bin_code,
                warehouse_code,
                quantity,
                spare_quantity,
            ]
        ),
    get_order_ids_by_part_code: (part_code) =>
        pool.query(
            `select order_number, o.product_code
                    from orders as o
                    inner join (select product_code
                    from bom
                    where part_code = $1) as b
                    on o.product_code = b.product_code`,
            [part_code]
        ),
    get_users: () =>
        pool.query(
            `SELECT id, concat(first_name, ' ', last_name) as name, email, 
            CASE
                WHEN is_email_auth = true THEN 'O'
                WHEN is_email_auth = false THEN 'X'
            END as is_email_auth
            , is_approved,
                CASE
                    WHEN is_approved IS NULL THEN 'Pending'
                    WHEN is_approved = true THEN 'Approved'
                            WHEN is_approved = false THEN 'Suspended'
                END as status
            FROM users
            WHERE is_system_admin = false`
        ),
    update_user_approved: (is_approved, id) =>
        pool.query("UPDATE users SET is_approved = $1 WHERE id = $2", [
            is_approved,
            id,
        ]),
};

module.exports = query;