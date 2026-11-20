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

  //success
  return res.redirect("/admin/product");
};

export { getAdminCreateProductPage, postAdminCreateProduct };
