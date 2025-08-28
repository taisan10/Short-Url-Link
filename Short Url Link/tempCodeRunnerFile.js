const exp = require("express")
const app = exp();
const PORT = 8005;
const urlRoute = require("./routes/url")
const {connectToMongoDB}= require("./connect")


connectToMongoDB("mongodb://localhost:27017/short-url")
.then (() => console.log("MongoDb connected" ));

app.use("/url", urlRoute);

app.listen(PORT , () => console.log(`Server Started at PORT no, : ${PORT}`))