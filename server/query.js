const {
    Pool
} = require('pg');
const keys = require('../config/keys');
const pool = new Pool({
    host: keys.db_host,
    port: keys.db_port,
    user: keys.db_username,
    password: keys.db_password,
    database: keys.database,
});

const query = {
    get_user_by_key: (key, value) =>
        pool.query(
            `SELECT id, first_name, last_name, email, password, title, telephone, is_email_auth, is_system_admin FROM users WHERE ${key} = $1`,
            [value]
        ),
    create_user: (email, password, first_name, last_name) =>
        pool.query(
            'INSERT INTO users (email, password, first_name, last_name) VALUES ($1, $2, $3, $4) RETURNING *',
            [email, password, first_name, last_name]
        ),
    delete_user_account: id =>
        pool.query('DELETE FROM users WHERE id = $1', [id]),
    update_user_info: (
            id,
            first_name,
            last_name,
            title,
            telephone,
            profile_url
        ) =>
        pool.query(
            'UPDATE users SET first_name = $2, last_name = $3, title = $4, telephone = $5 WHERE id = $1',
            [id, first_name, last_name, title, telephone]
        ),
    update_user_password: (password, id) =>
        pool.query('UPDATE users SET password = $1 WHERE id = $2', [password, id]),
    check_if_verified_email: email =>
        pool.query('SELECT is_email_auth FROM users WHERE email = $1', [email]),
    verify_user_email: email =>
        pool.query('UPDATE users SET is_email_auth = TRUE WHERE email = $1', [
            email,
        ]),

    get_user: () =>
        pool.query(
            `select row_number() over(order by email asc) as sn, email, concat(first_name||' '|| last_name) as name
            from users
            order by email asc`
        ),
};

module.exports = query;