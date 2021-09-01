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




// const passport = require('passport');
// const passportJWT = require('passport-jwt');
// const JWTStrategy   = passportJWT.Strategy;
// const ExtractJWT = passportJWT.ExtractJwt;
// const LocalStrategy = require('passport-local').Strategy;
// const bcrypt = require('bcryptjs');
// const query = require('../query');

// const jwt_options = {
//   jwtFromRequest: ExtractJWT.fromAuthHeaderAsBearerToken(),
//   secretOrKey: process.env.JWT_SECRET,
//   issuer: 'admin@zinnotech.com',
//   audience: 'zinnotech.com',
//   passReqToCallback: true,
//   algorithms: ['RS256'],
// };

// const verifyPassport = async (payload, done) =>{
//   try {
//   var user = null;
//   var error = null;

//   const result = await query.get_user_by_value('email', payload.claims.email);

//     // check email existence
//     if(result.rowCount === 0) {
//       error = {
//         token: null,
//         iat: null,
//         message: 'Please check email address',
//       };
//     } else {
//       user = result.rows[0];

//       return done(error, user);
//     }
//   } catch (error) {
//     return done(error, null);
//   }
// }

// const verifyCrediential = async (email, password, done) => {
//   try {
//     var user = null;
//     var error = null;

//     const result = await query.get_user_by_key('email', email);

//     // check email existence
//     if(result.rowCount === 0) {
//       error = {
//         token: null,
//         iat: null,
//         message: 'Please check email address',
//       };
//     } else {
//        // Compare hashed password from DB to password provided by user
//        const match = await bcrypt.compare(password, result.rows[0].password);

//        if (!match) {
//         error = {
//           token: null,
//           iat: null,
//           message: 'Please check password',
//         };
//        } else {
//         user = result.rows[0];
//        }
//     }
//     return done(error, user);
//   } catch (error) {
//     return done(error, null);
//   }
// }

// module.exports=()=>{
//   passport.use(new JWTStrategy(jwt_options, verifyPassport));
// };

// module.exports=()=>{
//   passport.use(new LocalStrategy({
//     usernameField: 'email',
//     passwordField: 'password'
//   }, verifyCrediential));
// };



// passport.use(
//   new LocalStrategy(
//     {
//       usernameField: 'email',
//       passwordField: 'password'
//     },
//     async (email, password, done) => {
//       try {
//         // Find user by email from db
//         const user = await query.get_user_by_key('email', email);

//         // Send error if user is not found
//         if (user.rowCount === 0) {
//           const err = {
//             token: null,
//             iat: null,
//             message: 'Email is incorrect',
//           };
//           return done(err);
//         }

//         // Compare hashed password from DB to password provided by user
//         const match = await bcrypt.compare(password, user.rows[0].password);

//         // If correct email & password is given, login user
//         if (match) {
//           const { password, ...rest } = user.rows[0];
//           return done(null, rest);
//         }

//         // Send error if password provided by user is incorrect
//         const err = {
//           token: null,
//           iat: null,
//           message: 'Password is incorrect',
//         };
//         return done(err);
//       } catch (err) {
//         return done(err);
//       }
//     }
//   )
// );