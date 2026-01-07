// Middleware to check role
function checkRole(role) {
    return (req, res, next) => {
        if(req.session.role === role) {
            next();
        } else {
          res.status(401).json(
            {
              success: true,
              message:"Access Denied"
              }
            );
        }
    }
}

module.exports =  checkRole;