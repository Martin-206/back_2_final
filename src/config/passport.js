import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { Strategy as JwtStrategy, ExtractJwt } from "passport-jwt";
import { UserModel } from "../models/user.model.js";
import { CartModel } from "../models/cart.model.js";
import { createHash, isValidPassword } from "../utils/crypto.js";

export const initializePassport = () => {
  // REGISTER
  passport.use(
    "register",
    new LocalStrategy(
      { usernameField: "email", passReqToCallback: true },
      async (req, email, password, done) => {
        try {
          const { first_name, last_name, age } = req.body;

          // validaciones mínimas
          if (!first_name || !last_name || !email || !password || age === undefined) {
            return done(null, false, { message: "Missing required fields" });
          }

          const exists = await UserModel.findOne({ email });
          if (exists) return done(null, false, { message: "Email already exists" });

          // crear carrito vacío para el user
          const cart = await CartModel.create({ products: [] });

          const user = await UserModel.create({
            first_name,
            last_name,
            email,
            age: Number(age),
            password: createHash(password),
            cart: cart._id,
            role: "user",
          });

          return done(null, user);
        } catch (err) {
          return done(err);
        }
      }
    )
  );

  // LOGIN
  passport.use(
    "login",
    new LocalStrategy(
      { usernameField: "email" },
      async (email, password, done) => {
        try {
          const user = await UserModel.findOne({ email });
          if (!user) return done(null, false, { message: "Invalid credentials" });

          if (!isValidPassword(password, user.password))
            return done(null, false, { message: "Invalid credentials" });

          return done(null, user);
        } catch (err) {
          return done(err);
        }
      }
    )
  );

  // JWT extractor desde COOKIE
  const cookieExtractor = (req) => {
    const name = process.env.JWT_COOKIE_NAME || "accessToken";
    return req?.cookies?.[name] || null;
  };

  // CURRENT (JWT)
  passport.use(
    "current",
    new JwtStrategy(
      {
        jwtFromRequest: ExtractJwt.fromExtractors([cookieExtractor]),
        secretOrKey: process.env.JWT_SECRET,
      },
      async (jwt_payload, done) => {
        try {
          const user = await UserModel.findById(jwt_payload.id).lean();
          if (!user) return done(null, false, { message: "User not found" });

          delete user.password;
          return done(null, user);
        } catch (err) {
          return done(err, false);
        }
      }
    )
  );
};
