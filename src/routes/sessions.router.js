import { Router } from "express";
import passport from "passport";
import { signToken } from "../utils/jwt.js";
import { authCurrent } from "../middlewares/auth.js";
import { UserDTO } from "../dto/user.dto.js";
import { sessionsService } from "../services/sessions.service.js";

const router = Router();

/* =========================
   REGISTER
========================= */
router.post(
  "/register",
  passport.authenticate("register", { session: false }),
  (req, res) => {
    res.status(201).json({
      status: "success",
      message: "User registered successfully",
    });
  }
);

/* =========================
   LOGIN (JWT en cookie)
========================= */
router.post(
  "/login",
  passport.authenticate("login", { session: false }),
  async (req, res) => {
    const user = req.user;

    const token = signToken({
      id: user._id.toString(),
      role: user.role,
    });

    const cookieName = process.env.JWT_COOKIE_NAME || "accessToken";

    res.cookie(cookieName, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: false, // en producción (HTTPS) -> true
      maxAge: 60 * 60 * 1000, // configurads a 1 hora
    });

    res.json({ status: "success" });
  }
);

/* =========================
   CURRENT (DTO)
========================= */
router.get("/current", authCurrent, (req, res) => {
  res.json({
    status: "success",
    user: new UserDTO(req.user),
  });
});

/* =========================
   LOGOUT
========================= */
router.post("/logout", (req, res) => {
  const cookieName = process.env.JWT_COOKIE_NAME || "accessToken";
  res.clearCookie(cookieName);
  res.json({ status: "success", message: "Logged out successfully" });
});

/* =========================
   PASSWORD RESET
========================= */

// Solicitar recuperación
router.post("/forgot-password", async (req, res) => {
  try {
    const email = (req.body?.email || "").trim().toLowerCase();

    await sessionsService.requestPasswordReset(email);

    // No revelar si el email existe o no
    res.json({
      status: "success",
      message: "If the email exists, a reset link has been sent",
    });
  } catch (err) {
    res.status(500).json({
      status: "error",
      error: "Unable to process request",
    });
  }
});

// Restablecer contraseña
router.post("/reset-password", async (req, res) => {
  try {
    const token = (req.body?.token || "").trim();
    const password = req.body?.password || "";

    await sessionsService.resetPassword(token, password);

    res.json({
      status: "success",
      message: "Password updated successfully",
    });
  } catch (err) {
    res.status(400).json({
      status: "error",
      error: err.message,
    });
  }
});

export default router;
