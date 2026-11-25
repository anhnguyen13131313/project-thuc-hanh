import { prisma } from "@/config/client";
const getProduct = async () => {
  const product = await prisma.product.findMany();
  return product;
};

const getProductById = async (id: number) => {
  return await prisma.product.findUnique({
    where: {
      id: id,
    },
  });
};

export { getProduct, getProductById };
