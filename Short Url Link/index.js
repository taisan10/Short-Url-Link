const express = require("express")
const path = require("path")
const app = express();
const PORT = 8005;
const {connectToMongoDB}= require("./connect")
const URL = require("./models/url")
const cookieParser = require("cookie-parser")
const { checkforAuthentication,restrictTo} = require("./middlewares/auth") 

// routes
const urlRoute = require("./routes/url")
const starticrouter = require("./routes/starticrouter")
const UserRoute = require("./routes/user")

// connection 
connectToMongoDB("mongodb://localhost:27017/short-url")
.then (() => console.log("MongoDb connected" ));

app.use (express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(checkforAuthentication);



// Server Side Rendering 
app.set("view engine", "ejs")
app.set("views", path.resolve("./views") )



app.use("/url", restrictTo(["Normal","Admin"]) ,urlRoute);
app.use ("/", starticrouter);
app.use("/user",  UserRoute);

app.get('/url/:shortId' , async (req,res)=>{
    const shortId = req.params.shortId;
    const entry = await URL.findOneAndUpdate({
        shortId,

    }, {
        $push: {
            visitHistory: {
                timestamp: Date.now(),
            },
        },
    
    });
    res.redirect(entry.redirectURL);
});

app.listen(PORT , () => console.log(`Server Started at PORT: ${PORT}`))