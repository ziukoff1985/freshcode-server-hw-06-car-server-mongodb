const attachFileToBody = (fieldName) => (req, res, next) => {
    if (req.file) {
        req.body[fieldName] = req.file.filename;
    }

    next();
};

module.exports = attachFileToBody;
