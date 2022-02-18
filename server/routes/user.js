const { isLoggedIn } = require('./middleware');
const query = require('../query');
const logger = require('../utils/logger')('profile.js');

module.exports = app => {
    app.get('/api/users', isLoggedIn, async (req, res) => {
        try {
            const users = await query.get_users();

            return res.status(200).send(users.rows);
        } catch (err) {
            logger.error(`Error : ${err}`);
            return res.status(400).send(err);
        }
    });

    app.put('/api/approved_user', isLoggedIn, async (req, res) => {
        try {
            const users = await query.update_user_approved(true, req.body.id);

            return res.status(200).send({
                is_approved: true,
                message: 'User has been successfully approved',
              });
        } catch (err) {
            logger.error(`Error : ${err}`);
            return res.status(400).send(err);
        }
    });

    app.put('/api/unsuspend_user', isLoggedIn, async (req, res) => {
        try {
            const users = await query.update_user_approved(true, req.body.id);

            return res.status(200).send({
                is_approved: true,
                message: 'User has been successfully unbanned',
              });
        } catch (err) {
            logger.error(`Error : ${err}`);
            return res.status(400).send(err);
        }
    });

    app.put('/api/suspend_user', isLoggedIn, async (req, res) => {
        try {
            const users = await query.update_user_approved(false, req.body.id);

            return res.status(200).send({ is_approved: false, message: 'User has been successfully banned' });
        } catch (err) {
            logger.error(`Error : ${err}`);
            return res.status(400).send(err);
        }
    });
};