import { prisma } from "@/config/client";
import { comparePassword, hashPassword } from "../user.service";
import { ACCOUNT_TYPE } from "@/config/constant";
const isEmailExist = async (email: string) => {
  const user = await prisma.user.findUnique({
    where: {
      username: email,
    },
  });

  return Boolean(user);
};

const registerNewUser = async (
  fullName: string,
  email: string,
  password: string,
) => {
  const passwordHashed = await hashPassword(password);
  const userRole = await prisma.role.findUnique({
    where: {
      name: "USER",
    },
  });

  if (!userRole) {
    throw new Error("User Role not found");
  }

  const newUser = await prisma.user.create({
    data: {
      fullName: fullName,
      username: email,
      password: passwordHashed,
      accountType: ACCOUNT_TYPE.SYSTEM,
      roleId: userRole.id,
    },
  });
  return newUser;
};

const handleLogin = async (
  username: string,
  password: string,
  callback: any,
) => {
  //check user exits in dabase
  const user = await prisma.user.findUnique({
    where: { username },
  });
  if (!user) {
    return callback(null, false, {
      message: "username not Found",
    });
  }
  //compare password
  const isMatch = await comparePassword(password, user.password);
  if (!isMatch) {
    return callback(null, false, {
      message: "Invalid password",
    });
  }

  return callback(null, user);
};

export { isEmailExist, registerNewUser, handleLogin };
