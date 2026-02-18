import passport from "passport";

export const authCurrent = (req, res, next) => {
  passport.authenticate("current", { session: false }, (err, user, info) => {
    if (err) return res.status(500).json({ error: "Auth error", detail: err.message });
    if (!user) return res.status(401).json({ error: "Unauthorized", detail: info?.message || "Token missing/invalid" });
    req.user = user;
    next();
  })(req, res, next);
};
