const fs = require('fs');
const mv = require('mv');
const multer = require('multer');
const { isLoggedIn } = require('./middleware');
const query = require('../query');
const upload_dir = 'PATH';
const excel = require("exceljs");
const storage = multer.diskStorage({
    destination: (_req, _file, cb) => {
        cb(null, upload_dir);
    },
    filename: (_req, file, cb) => {
        cb(null, file.originalname);
    },
});
// Multer 설정. 파일 사이즈 limit 설정은 https://stackoverflow.com/questions/34697502/how-to-limit-the-file-size-when-uploading-with-multer 참고
// 기본으로 1MB 파일 사이즈 limit
const upload = multer({
    storage
}).array('files');

module.exports = app => {
    app.post('/api/files', isLoggedIn, (req, res) => {

        upload(req, res, async err => {
            // Send error if something goes wrong during uploading process
            if (err instanceof multer.MulterError) {
                return res
                    .status(400)
                    .send('Multer error has occured while trying to upload');
            } else if (err) {
                return res
                    .status(400)
                    .send('Unknown error has occurred while trying to upload');
            }

            // Send error if files have not been selected
            if (req.files === undefined || req.files.length === 0) {
                return res.status(400).send('You must select a file to upload');
            }

            try {
                // FIXME : PARSING LOGIC HERE

                // FIXME : DATA STORE TO DB LOGIC HERE

                // FIXME : FILE SAVE LOGIC HERE (IF NEEDED)

                return res.status(201).send(true);
            } catch (error) {
                return res.status(400).send(err);
            }
        });
    });

    app.delete('/api/files', isLoggedIn, async (req, res) => {
        try {
            // FIXME : TARGET FILE CHECK LOGIC HERE

            // FIXME : DELETE FROM DB LOGIC (IF NEEDED)

            // FIXME : DELETE FROM FILE LOGIC (IF NEEDED)

            return res.status(201).send(true);
        } catch (error) {
            return res.status(400).send(err);
        }
    });

    app.get('/api/files/download', isLoggedIn, async (req, res) => {
        try {
            //https://www.bezkoder.com/node-js-download-excel-file/
            // FIXME : TARGET DATA COMPOSITION LOGIC HERE

            // FIXME : MAKE TARGET(XLS, CSv) FILE LOGIC HERE

            // FIXME : SEND FILE LOGIC HERE

            return res.status(201).send(true);
        } catch (error) {
            return res.status(400).send(err);
        }
    });
};