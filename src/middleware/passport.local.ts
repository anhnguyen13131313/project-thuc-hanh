import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import bcrypt from "bcrypt";
import { prisma } from "@/config/client";
import { handleLogin } from "@/services/client/auth.service";

const configPassportLocal = () => {
  passport.use(
    new LocalStrategy(async (username, password, callback) => {
      try {
        return await handleLogin(username, password, callback);
      } catch (err) {
        // 6. Nếu có lỗi hệ thống / lỗi DB -> báo lỗi cho Passport
        return callback(err);
      }
    }),
  );
};

export default configPassportLocal;
