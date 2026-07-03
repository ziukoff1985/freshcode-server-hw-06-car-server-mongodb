/** If file uploaded, attach file name to body
 * @param {string} fieldName - Field name to add file to body
 */
const attachFileToBody = (fieldName) => (req, res, next) => {
    if (req.file) {
        req.body[fieldName] = req.file.filename;
    }

    next();
};

module.exports = attachFileToBody;
