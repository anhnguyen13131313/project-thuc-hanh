import { prisma } from "@/config/client";

const handleCreateProduct = async (
  name: string,
  price: number,
  quantity: number,
  detailDesc: string,
  shortDesc: string,
  factory: string,
  target: string,
  image: string,
) => {
  const newProduct = await prisma.product.create({
    data: {
      name,
      price,
      quantity,
      detailDesc,
      shortDesc,
      factory,
      target,
      image,
    },
  });
  return newProduct;
};

const getProductList = async () => {
  return await prisma.product.findMany();
};

const getProductById = async (id: any) => {
  const product = await prisma.product.findUnique({
    where: {
      id: +id,
    },
  });

  return product;
};

const updateProductById = async (
  id: number,
  name: string,
  price: string,
  quantity: string,
  detailDesc: string,
  shortDesc: string,
  factory: string,
  target: string,
  image: string,
) => {
  const updatedProduct = await prisma.product.update({
    where: {
      id: +id,
    },
    data: {
      name,
      price: +price,
      quantity: +quantity,
      detailDesc,
      shortDesc,
      factory,
      target,
      ...(image ? { image } : {}),
    },
  });

  return updatedProduct;
};

const handleDeleteProduct = async (id: any) => {
  await prisma.product.delete({
    where: {
      id: +id,
    },
  });
};
export {
  handleCreateProduct,
  getProductList,
  getProductById,
  updateProductById,
  handleDeleteProduct,
};
