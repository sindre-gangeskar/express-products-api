import prisma from "@/prisma/prisma";

export default class ProductService {
  static async getAll() {
    try {
      return await prisma.product.findMany();
    } catch (error) {
      throw error;
    }
  }
  static async create(name: string, description: string, categoryId: number, brandId: number, img_url?: string) {
    try {
      return await prisma.product.create({ data: { name, description, categoryId, brandId, img_url } });
    } catch (error) {
      throw error;
    }
  }
}