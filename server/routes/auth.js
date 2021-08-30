const passport = require('passport');
const bcrypt = require('bcryptjs');
const query = require('../query');
const logger = require('../utils/logger')('auth.js');

module.exports = app => {
  // 로그인
  app.put(
    '/api/login',
    passport.authenticate('local', {
      session: false,
    }),
    async (req, res) => {
      const {
        email,
        is_email_auth
      } = req.user;

      if (!is_email_auth) {
        logger.info(`Email is not verified: ${email}`);
        return res.status(200).send({ message: 'Email is not verified' });
      }

      logger.info(`User login: ${JSON.stringify(req.user)}`);
      // Send token back to client
      return res.status(200).send({
        ...req.user,
        token,
        iat: new Date().getTime(),
        message: '',
      });  
    }
  );

  app.post('/api/signup', async (req, res, next) => {
    const { email, password, first_name, last_name } = req.body;

    try {
      // Check if email is already in use
      const user = await query.get_user_by_key('email', email);

      // Create user with encrypted password if email is not in use
      if (user.rowCount === 0) {
        bcrypt.hash(password, 8, async (err, hash) => {
          if (err) {
            return next(err);
          }

          let new_user;

          new_user = await query.create_user(
            email,
            hash,
            first_name,
            last_name
          );
        

          logger.info(`New account created: ${email}`);
          return res.status(201).send({
            is_success: true,
            message: 'New account has been created successfully',
          });
        });
      } else {
        // Send error if email is already in use
        logger.info(`Email is already in use: ${email}`);
        return res.status(201).send({
          is_success: false,
          message: 'Email is already in use',
        });
      }
    } catch (err) {
      return next(err);
    }
  });

  app.get('/api/logout', (req, res) => {
    logger.info('User logout');
    req.logout();
    res.status(200).send({
      message: 'You have successfully logged out',
    });
  });

  app.get(
    '/api/current_user',
    passport.authenticate('jwt', {
      session: false,
    }),
    (req, res) => res.status(200).send(req.user)
  );
};
