import { prisma } from "@/config/client";
import { hashPassword } from "../user.service";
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

export { isEmailExist, registerNewUser };
