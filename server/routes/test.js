// const passport = require('passport');
// const AUTHENTICATE = passport.authenticate('jwt', { session: false });
const {
    isLoggedIn
} = require('./middleware');
const query = require('../query');
const logger = require('../utils/logger')('profile.js');

module.exports = app => {
    app.get('/api/test', isLoggedIn, (req, res) => {
        try {
            logger.info(`${req.user.email} accessed test router`);
            return res.status(201).send({
                message: `${req.user.email} accessed test router`
            });
        } catch (err) {
            logger.error(`Error : ${err}`);
            return res.status(400).send(err);
        }
    });
};