const app = require("./src/app");
const connectToDB = require("./src/config/database");
const port = process.env.PORT || 3004;

connectToDB();

app.listen(port, () => {
  console.log(`Server running at port : ${port}`);
});
