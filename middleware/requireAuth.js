
export function requireAuth(req, res, next){
    // console.log('Checking authentication for session:', req.session);
    if(!req.session.userId && !req.session.user?.id){
        res.status(401).json({success: false, message: 'Unauthorized. Please log in to access this resource.'})
    } else {
        next();
    }
}