const express = require("express");
const app = express();

app.use(express.json());

const postsRoutes = require("./routes/postRoutes");
app.use("/posts", postsRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
