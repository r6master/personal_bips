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
    create_coord: (product_code, slot_name, x, y) =>
        pool.query(
            "INSERT INTO product_coord (product_code, slot_name, x, y) VALUES ($1, $2, $3, $4);",
            [product_code, slot_name, x, y, string_restriction]
        ),
    delete_coord: (product_codes) =>
        pool.query(`
                DELETE FROM product_coord
                WHERE product_code IN (${product_codes})
        `),
    delete_placement:(placement_id) =>
        pool.query(`
        DELETE FROM placement
        WHERE id = $1
        `, [placement_id]),

    get_placement_result_by_product_code: (product_code) =>
    pool.query(
        `SELECT id,
            bin_list
            FROM (
                SELECT   Row_number() OVER (partition BY bin_list ORDER BY date_placement DESC) AS rownum,
                    id,
                    bin_list
                FROM (
                    SELECT   inner_table.id,
                        array_to_string(array_agg(quantity order BY quantity ASC), ':') AS bin_list,
                        inner_table.                                                       date_placement
                    FROM (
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
                    pc.y
            FROM   product_coord AS pc
            WHERE  product_code = $1`,
            [product_code]
        ),

    get_product_coord_by_product_code_slot_names: (product_code, slot_names) =>
        pool.query(
            `SELECT pc.product_code,
                    pc.slot_name,
                    pc.x,
                    pc.y
            FROM   product_coord AS pc
            WHERE  product_code = $1 and slot_name in (` +
            slot_names +
            ")",
            [product_code]
        ),

    create_placement: (user_id, product_code) =>
        pool.query(
            `INSERT INTO placement(user_id, product_code)
        VALUES  ($1, $2, $3) RETURNING (id)`,
            [user_id, product_code]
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

    get_product_list: () =>
        pool.query(`
        SELECT product_code, count(product_code) AS count
        FROM product_coord
        GROUP BY product_code
        ORDER BY product_code;
        `),
    get_slot_list: (product_code) =>
        pool.query(`
        SELECT slot_name, x, y
        FROM product_coord
        WHERE product_code = $1
        ORDER BY 
            left(slot_name, 1),
            SUBSTRING(slot_name FROM '([0-9]+)')::BIGINT ASC;
        `, [product_code]),
};

module.exports = query;