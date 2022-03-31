const passport = require("passport");
const {
    isLoggedIn,
    isNotLoggedIn
} = require("./middleware");
const bcrypt = require("bcryptjs");
const query = require("../query");
const logger = require("../utils/logger")("auth.js");

module.exports = (app) => {
    // 로그인
    app.put("/api/login", isNotLoggedIn, async (req, res, next) => {
        try {
            // 아까 local로 등록한 인증과정 실행
            passport.authenticate("local", (authError, user, info) => {
                // 인증이 실패했거나 유저 데이터가 없다면 에러 발생
                if (authError) {
                    res.status(200).json({
                        message: authError.message,
                    });
                    return;
                }
                if (!user) {
                    res.status(200).json({
                        message: info.message,
                    });
                    return;
                }

                const {
                    email,
                    is_email_auth,
                    is_approved
                } = user;

                if (!is_email_auth) {
                    logger.info(`Email is not verified: ${email}`);
                    return res.status(200).send({
                        message: "Email is not verified",
                    });
                }
                if (is_approved === false) {
                    logger.info(`Your account is suspended: ${email}`);
                    return res.status(200).send({
                        message: "Your account is suspended",
                    });
                }
                if (is_approved === null) {
                    logger.info(`Your account is not activated: ${email}`);
                    return res.status(200).send({
                        message: "Your account is not activated",
                    });
                }

                // user데이터를 통해 로그인 진행
                return req.login(user, (loginError) => {
                    if (loginError) {
                        res.send(loginError);
                        return;
                    }

                    return res.status(200).send({
                        user,
                    });
                });
            })(req, res, next);
        } catch (error) {
            console.error(error);
            next(error);
        }
    });

    app.post("/api/signup", async (req, res, next) => {
        const {
            email,
            password,
            first_name,
            last_name
        } = req.body;

        try {
            // Check if email is already in use
            const user = await query.get_user_by_key("email", email);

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
                        message: "New account has been created successfully",
                    });
                });
            } else {
                // Send error if email is already in use
                logger.info(`Email is already in use: ${email}`);
                return res.status(201).send({
                    is_success: false,
                    message: "Email is already in use",
                });
            }
        } catch (err) {
            return next(err);
        }
    });

    app.get("/api/logout", (req, res) => {
        logger.info("User logout");
        req.logout();
        req.session.destroy();
        res.status(200).send({
            message: "You have successfully logged out",
        });
    });

    app.get("/api/current_user", isLoggedIn, (req, res) => {
        return res.status(200).send(req.user);
    });
};