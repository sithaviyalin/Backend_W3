function auth(req, res, next) {
    const token = req.query.token;
    const VALID_TOKEN = "xyz123";

    if(token !== VALID_TOKEN) {
        return res.status(401).json({
            error: "Unauthorized" 
        });
    }

    next();
}
export default auth;