const dotenv = require("dotenv");
const connectiondb = require("./config/db");
const app = require("./app");

dotenv.config();

connectiondb();

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});