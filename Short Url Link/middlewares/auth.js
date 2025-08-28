


const{getUser}=require("../service/Auth")


function checkforAuthentication(req,res,next){
    
    const tokenCookie = req.cookies?.token;
    req.user= null;

    const token = tokenCookie;
    const user = getUser(token);
   
    req.user=user;
    return next();
}

function restrictTo(role= []){
    return function (req,res,next){
        if(!req.user) return res.redirect("/login");
        if(!role.includes(req.user.role)) return res.end("Unauthorized");
        return next();

    };
}

module.exports = {
  checkforAuthentication,
  restrictTo
};