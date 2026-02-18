import crypto from "crypto";
import { UserModel } from "../models/user.model.js";
import { transporter } from "../config/mailer.js";
import { createHash, isValidPassword } from "../utils/crypto.js";
import { ERRORS } from "../utils/errors.js";

export const sessionsService = {
  async requestPasswordReset(email) {
    if (!email) return;

    const user = await UserModel.findOne({ email });
    if (!user) return; // no revelamos nada

    const token = crypto.randomBytes(32).toString("hex");
    const exp = new Date(Date.now() + 60 * 60 * 1000); // configurado para una hora.

    user.resetToken = token;
    user.resetTokenExp = exp;
    await user.save();

    const appUrl = process.env.APP_URL || "http://localhost:8080";
    const link = `${appUrl}/reset-password?token=${token}`;

    // botón + link
    await transporter.sendMail({
      from: process.env.MAIL_USER,
      to: email,
      subject: "Restablecer contraseña",
      html: `
        <h3>Restablecer contraseña</h3>
        <p>Este enlace expira en 1 hora.</p>
        <p>
          <a href="${link}" style="display:inline-block;padding:10px 14px;background:#111;color:#fff;text-decoration:none;border-radius:6px;">
            Restablecer contraseña
          </a>
        </p>
        <p>Si no solicitaste esto, podés ignorar este email.</p>
      `,
    });
  },

  async resetPassword(token, newPassword) {
    if (!token) throw ERRORS.BAD_REQUEST("Token requerido");
    if (!newPassword || newPassword.length < 6)
      throw ERRORS.BAD_REQUEST("Password inválida (mínimo 6 caracteres)");

    const user = await UserModel.findOne({
      resetToken: token,
      resetTokenExp: { $gt: new Date() }, // no expirado
    });

    if (!user) throw ERRORS.BAD_REQUEST("Token inválido o expirado");

    // no repetir contraseña
    if (isValidPassword(newPassword, user.password)) {
      throw ERRORS.BAD_REQUEST("No podés usar la misma contraseña anterior");
    }

    user.password = createHash(newPassword);
    user.resetToken = null;
    user.resetTokenExp = null;
    await user.save();

    return true;
  },
};