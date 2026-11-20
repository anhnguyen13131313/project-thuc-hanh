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
export { handleCreateProduct, getProductList };
