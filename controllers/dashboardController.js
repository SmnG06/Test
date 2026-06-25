// exports.dashboard = (req, res) => {
//   res.json({
//     message: "Selamat datang di Dashboard",
//     user: req.user,
//   });
// };

const path = require("path");
exports.dashboard = (req, res) => {
    res.sendFile(
        path.join(__dirname, '../views/admin.html')
    );
};