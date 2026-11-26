import { registerNewUser } from "@/services/client/auth.service";
import { RegisterSchema, TRegisterSchema } from "@/validation/register.schema";
import { Request, Response } from "express";
const getLoginPage = (req: Request, res: Response) => {
  return res.render("client/auth/login.ejs");
};

const getRegisterPage = (req: Request, res: Response) => {
  const errors: string[] = [];
  const oldData = {
    fullName: "",
    username: "",
  };
  return res.render("client/auth/register.ejs", { errors, oldData });
};

const postRegister = async (req: Request, res: Response) => {
  const { fullName, username } = req.body as TRegisterSchema;

  const validate = await RegisterSchema.safeParseAsync(req.body);
  if (!validate.success) {
    const errorsZod = validate.error.issues;
    const errors = errorsZod.map((item) => `${item.message} (${item.path[0]})`);
    const oldData = {
      fullName,
      username,
    };
    return res.render("client/auth/register.ejs", { errors, oldData });
  }
  await registerNewUser(
    validate.data.fullName,
    validate.data.username,
    validate.data.password,
  );

  return res.redirect("/login");
};

export { getLoginPage, getRegisterPage, postRegister };
