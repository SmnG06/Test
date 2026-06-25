const path = require("path");
exports.loginn = (req, res) => {
    res.sendFile(
        path.join(__dirname, '../views/login.html')
    );
};