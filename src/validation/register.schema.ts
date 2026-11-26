import { isEmailExist } from "@/services/client/auth.service";
import { z } from "zod";

export const RegisterSchema = z
  .object({
    fullName: z.string().trim().min(1, { message: "tên không được để trống" }),
    username: z
      .string()
      .trim()
      .email({ message: "Email không đúng định dạng" })
      .refine(async (email) => !(await isEmailExist(email)), {
        message: "Email đã tồn tại",
      }),
    password: z.string().min(3, { message: "password tối thiểu 3 ký tự" }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Mật khẩu xác nhận không khớp",
    path: ["confirmPassword"],
  });

export type TRegisterSchema = z.infer<typeof RegisterSchema>;
