module.exports = (req, res, next) => {
    try {

        // 🔹 Check session exists
        if (!req.session.user) {
            return res.redirect('/admin/login');
        }

        // 🔹 Attach user globally for controllers
        req.user = req.session.user;

        // 🔹 Extra safety check
        if (!req.user || !req.user.role) {
            return res.redirect('/admin/login');
        }

        // 🔹 Optional debug (remove in production if needed)
        // console.log("Logged in user:", req.user.email, req.user.role);

        next();

    } catch (error) {
        console.log("Auth Middleware Error:", error);
        return res.redirect('/admin/login');
    }
};