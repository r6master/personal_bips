// const passport = require('passport');
// const AUTHENTICATE = passport.authenticate('jwt', { session: false });
const {
    isLoggedIn
} = require('./middleware');
const query = require('../query');
const logger = require('../utils/logger')('profile.js');

module.exports = app => {
    app.get('/api/test', isLoggedIn, async (req, res) => {
        try {
            const users = await query.get_user();

            return res.status(200).send(users.rows);
        } catch (err) {
            logger.error(`Error : ${err}`);
            return res.status(400).send(err);
        }
    });
};