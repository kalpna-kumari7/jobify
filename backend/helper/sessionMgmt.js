const session = require("express-session");

//?  this function set session values bases on key and value 
const setSession = (req, key, value) => {
  req.session[key] = value;
}


//? this function return  session value 
const getSession = (req, key) => {
  return req.session[key];
}


//? this function remove or destroy session 
const destroySession = (req) => {
  req.session.destroy();
  
}

module.exports = {setSession , getSession , destroySession}