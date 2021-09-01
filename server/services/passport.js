const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const bcrypt = require('bcryptjs');
const query = require('../query');
const menu = require('../utils/menu');

const verifyCrediential = async (email, password, done) => {
    try {
        var user = false;
        var error = null;
        var message = null;

        const result = await query.get_user_by_key('email', email);

        // check email existence
        if (result.rowCount === 0) {
            message = {
                message: 'Please check email address'
            };
        } else {
            // Compare hashed password from DB to password provided by user
            const match = await bcrypt.compare(password, result.rows[0].password);

            if (!match) {
                message = {
                    message: 'Please check password'
                };
            } else {
                //exclude password
                var {
                    password,
                    ...user
                } = result.rows[0];
            }
        }
        return done(error, user, message);
    } catch (error) {
        return done(error, null);
    }
}

const verifyPassport = async (id, done) => {
    try {
        var user = null;
        var error = null;
        var message = null;

        const result = await query.get_user_by_key('id', id);

        // check email existence
        if (result.rowCount === 0) {
            message = 'Please check email address';
        } else {
            const user = {
                ...result.rows[0],
                menu: menu[0],
              };

            return done(error, user, message);
        }
    } catch (error) {
        return done(error, null);
    }
}

module.exports = () => {
    passport.serializeUser((user, done) => {
        done(null, user.id);
    });

    passport.deserializeUser((id, done) => verifyPassport(id, done))

    // local strategy
    passport.use(new LocalStrategy({
        usernameField: 'email',
        passwordField: 'password',
        menu: menu
    }, verifyCrediential));
};