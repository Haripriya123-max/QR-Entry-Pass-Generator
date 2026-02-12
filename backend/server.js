const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/auth", require("./routes/auth"));
app.use("/pass", require("./routes/pass"));
app.use("/scan", require("./routes/scan"));
app.use("/admin", require("./routes/admin"));

app.listen(5000, () => console.log("Server running on 5000"));
