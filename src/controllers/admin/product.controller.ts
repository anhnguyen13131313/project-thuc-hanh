import { handleCreateProduct } from "@/services/admin/product.service";
import { ProductSchema, TProductSchema } from "@/validation/product.schema";
import { Request, Response } from "express";

const getAdminCreateProductPage = async (req: Request, res: Response) => {
  const errors: string[] = [];
  const oldData = {
    name: "",
    price: "",
    detailDesc: "",
    shortDesc: "",
    quantity: "",
    factory: "",
    target: "",
  };

  return res.render("admin/product/create.ejs", { errors, oldData });
};
const postAdminCreateProduct = async (req: Request, res: Response) => {
  const { name, price, quantity, detailDesc, shortDesc, factory, target } =
    req.body as TProductSchema;

  const validate = ProductSchema.safeParse(req.body);
  if (!validate.success) {
    //error
    const errorsZod = validate.error.issues;
    const errors = errorsZod?.map((item) => `${item.message} (${item.path})`);

    const oldData = {
      name: name,
      price: price,
      detailDesc: detailDesc,
      shortDesc: shortDesc,
      quantity: quantity,
      factory: factory,
      target: target,
    };
    return res.render("admin/product/create.ejs", { errors, oldData });
  }
  const file = req.file;
  const image = file?.filename ?? "";
  await handleCreateProduct(
    validate.data.name,
    validate.data.price,
    validate.data.quantity,
    validate.data.detailDesc,
    validate.data.shortDesc,
    validate.data.factory,
    validate.data.target,
    image,
  );
  //success
  return res.redirect("/admin/product");
};

export {
  getAdminCreateProductPage,
  postAdminCreateProduct,
};
