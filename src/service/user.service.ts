import getConnection from "../config/database";
import { prisma } from "@/config/client";
const handleCreateUser = async (
  fullName: string,
  email: string,
  address: string,
) => {
  //insert into database
  const newUser = await prisma.user.create({
    data: {
      fullName: fullName,
      username: email,
      address: address,
      password: "",
      accountType: "",
    },
  });
  return newUser;
};

const getAllUsers = async () => {
  const users = await prisma.user.findMany();
  return users;
};
const getAllRoles = async () => {
  const roles = await prisma.role.findMany();
  return roles;
};

const handleDeleteUser = async (id: any) => {
  const user = await prisma.user.delete({
    where: {
      id: +id,
    },
  });
  return user;
};
const getUserById = async (id: any) => {
  const user = await prisma.user.findUnique({
    where: {
      id: +id,
    },
  });
  return user;
};

const updateUserById = async (
  id: string,
  fullName: string,
  email: string,
  address: string,
) => {
  const updatedUser = await prisma.user.update({
    where: { id: +id },
    data: {
      fullName: fullName,
      username: email,
      address: address,
      password: "",
      accountType: "",
    },
  });
  return updatedUser;
};
export {
  handleCreateUser,
  getAllUsers,
  handleDeleteUser,
  getUserById,
  updateUserById,
  getAllRoles,
};
