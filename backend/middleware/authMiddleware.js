function isAuth(req, res, next) {
  console.log("Cookies:", req.cookies);
  console.log("Session:", req.session);

  if (req.session && req.session.isAuth) {
    next(); // user authenticated
  } else {
    console.log("Unauthorized access");
    return res.status(401).json({
      success: false,
      message: "Unauthorized: Please login.",
    });
  }
}

//check already logged in or not

function isLoggedIn(req, res, next) {
  if (req.session && req.session.isAuth) {
    return res.status(200).json({
      success: true,
      username: req.session.username,
      role:req.session.role,
      redirectTo: `dashboard/${req.session.role}`,
    });
  } else {
    console.log("Unauthorized access");
    return res.status(401).json({
      success: false,
      message: "Unauthorized: Please login.",
      redirectTo: `auth/login`,
    });
  }
}

module.exports = { isAuth, isLoggedIn };
