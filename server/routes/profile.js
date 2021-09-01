const passport = require('passport');
const fs = require('fs');
const bcrypt = require('bcryptjs');
const AUTHENTICATE = passport.authenticate('jwt', {
    session: false
});
const query = require('../query');
const logger = require('../utils/logger')('profile.js');

module.exports = app => {
    app.put('/api/profile', async (req, res) => {
        AUTHENTICATE
        try {
            const {
                id,
                first_name,
                last_name,
                title,
                telephone,
            } = req.body;

            await query.update_user_info(
                id,
                first_name,
                last_name,
                title,
                telephone
            );
            logger.info(`Profile updated: ${id}`);
            return res.status(201).send({
                message: 'Profile has been updated'
            });
        } catch (err) {
            logger.error(`Error while updating profile: ${err}`);
            return res.status(400).send(err);
        }
    });

    app.delete('/api/profile', async (req, res) => {
        AUTHENTICATE
        try {
            const {
                id,
                password
            } = req.body;
            const user = await query.get_user_by_key('id', id);
            const match = await bcrypt.compare(password, user.rows[0].password);

            if (match) {
                logger.info(`Account deleted: ${id}`);
                await query.delete_user_account(id);
                return res.status(200).send({
                    is_success: true,
                    message: 'Account has been successfully deleted',
                    description: '',
                });
            } else {
                logger.info('Incorrect password');
                return res.status(200).send({
                    is_success: false,
                    message: 'Incorrect password',
                    description: 'The provided password is incorrect. Please check your password and try again',
                });
            }
        } catch (err) {
            logger.error(`Error while deleting profile: ${err}`);
            return res.status(400).send(err);
        }
    });
};