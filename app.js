const express = require('express');
const path = require('path');
const keys = require('./config/keys');
const dotenv = require('dotenv');

const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const cors = require('cors');
const morgan = require('morgan');
const logger = require('./server/utils/logger')();

require('./server/services/passport');

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 Minutes
  max: 100, // 100 login attempts
});

//get environment from .env
dotenv.config();


const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json({ limit: '100mb' }));
app.use(express.urlencoded({ extended: true, limit: '100mb' }));
app.use(express.static('./client/public'));

app.use('/api/login', apiLimiter);
app.use(
  morgan(':method :url STATUS: :status', {
    stream: {
      write: message =>
        !message.includes('/api/') ? null : logger.info(message),
    },
  })
);

// Import api routes
// require('./server/routes')(app);
require('./server/routes/auth')(app);
require('./server/routes/email_verification')(app);
require('./server/routes/files')(app);
require('./server/routes/my')(app);
require('./server/routes/profile')(app);
require('./server/routes/reset_password')(app);
require('./server/routes/update_password')(app);
require('./server/routes/user')(app);

app.use((err, _req, res, _next) => {
  // If error code was not provided, default to status code 500
  if (!err.statusCode) {
    err.statusCode = 500;
  }
  res.status(err.statusCode).send(err.message);
});

// Production 배포시 line 80과 85를 삭제 혹은 코멘트 처리하시오
if (process.env.NODE_ENV === 'production') {
  logger.info(`Server is running under PRODUCTION mode`);

  app.use(express.static('client/build'));
  app.get('*', (_req, res) =>
    res.sendFile(path.resolve('client', 'build', 'index.html'))
  );
}

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  logger.info(`Server listening on port: ${PORT}`);
});
