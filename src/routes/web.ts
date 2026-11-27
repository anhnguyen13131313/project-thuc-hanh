import express, { Express } from "express";
import {
  getCreateUserPage,
  getHomePage,
  getViewUser,
  postCreateUser,
  postDeleteUser,
  postUpdateUser,
} from "../controllers/user.controller";
import {
  getAdminOrderPage,
  getAdminProductPage,
  getAdminUserPage,
  getDashboardPage,
} from "@/controllers/admin/dashboard.controller";
import fileUploadMiddleware from "@/middleware/multer";
import { getProductPage } from "@/controllers/client/product.controller";
import {
  getAdminCreateProductPage,
  getViewProduct,
  postAdminCreateProduct,
  postDeleteProduct,
  postUpdateProduct,
} from "@/controllers/admin/product.controller";
import {
  getLoginPage,
  getRegisterPage,
  postRegister,
} from "@/controllers/client/auth.controller";
import passport from "passport";

const router = express.Router();

const webRoutes = (app: Express) => {
  // ==================== CLIENT ROUTES ====================
  // Home & Product
  router.get("/", getHomePage);
  router.get("/product/:id", getProductPage);

  // Auth (Login / Register)
  router.get("/login", getLoginPage);
  router.post(
    "/login",
    passport.authenticate("local", {
      successRedirect: "/",
      failureRedirect: "/login",
    }),
  );
  router.get("/register", getRegisterPage);
  router.post("/register", postRegister);

  // ==================== ADMIN ROUTES ====================
  // Dashboard
  router.get("/admin", getDashboardPage);

  // User Management
  router.get("/admin/user", getAdminUserPage);
  router.get("/admin/create-user", getCreateUserPage);
  router.post(
    "/admin/handle-create-user",
    fileUploadMiddleware("avatar"),
    postCreateUser,
  );
  router.get("/admin/view-user/:id", getViewUser);
  router.post(
    "/admin/update-user",
    fileUploadMiddleware("avatar"),
    postUpdateUser,
  );
  router.post("/admin/delete-user/:id", postDeleteUser);

  // Product Management
  router.get("/admin/product", getAdminProductPage);
  router.get("/admin/create-product", getAdminCreateProductPage);
  router.post(
    "/admin/create-product",
    fileUploadMiddleware("image", "images/product"),
    postAdminCreateProduct,
  );
  router.get("/admin/view-product/:id", getViewProduct);
  router.post(
    "/admin/update-product",
    fileUploadMiddleware("image", "images/product"),
    postUpdateProduct,
  );
  router.post("/admin/delete-product/:id", postDeleteProduct);

  // Order Management
  router.get("/admin/order", getAdminOrderPage);

  app.use("/", router);
};

export default webRoutes;
