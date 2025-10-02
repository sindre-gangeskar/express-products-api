import prisma from './prisma';
import { Prisma } from '@/.prisma/generated/index';

const brands: Prisma.BrandCreateManyInput[] = [ { name: 'banana' }, { name: 'tiny' }, { name: 'sing' }, { name: 'threads' }, { name: 'soft' } ];
const categories: Prisma.CategoryCreateManyInput[] = [ { name: 'electronics' }, { name: 'clothing' }, { name: 'shoes' } ];
prisma.$transaction(async tx => {
  await tx.brand.createMany({ data: brands, skipDuplicates: true })
  await tx.category.createMany({ data: categories, skipDuplicates: true });

  const c = await tx.category.findMany();
  const b = await tx.brand.findMany();
  const products: Prisma.ProductCreateManyInput[] = [
    {
      name: 'Flip',
      brandId: b.find(x => x.name === "banana").id,
      categoryId: c.find(x => x.name === "electronics").id,
      price: 4500,
      description: "An amazing budget phone by Banana. 128gb of storage and great screen with 5G and Wifi 6. 6,7 inch screen"
    },
    {
      name: 'Flop',
      brandId: b.find(x => x.name === "banana").id,
      categoryId: c.find(x => x.name === "electronics").id,
      price: 6000,
      description: "A great phone for the more enthusiastic and tech-savvy people out there by Banana. 1TB of storage and Wifi 7, 6,9 inch screen"
    },
    {
      name: 'Leather Jacket',
      brandId: b.find(x => x.name === "threads").id,
      categoryId: c.find(x => x.name === "clothing").id,
      price: 1500,
      description: "A comfortable leather jacket by Threads. Suitable for autumn and spring seasons."
    },
    {
      name: 'Denim Jacket',
      brandId: b.find(x => x.name === "threads").id,
      categoryId: c.find(x => x.name === "clothing").id,
      price: 2200,
      description: "A great denim jacket by Threads. Giving you style to wear every day."
    },
  ]

  await tx.product.createMany({ data: products, skipDuplicates: true });
}).then(() => { console.log('Successfully seeded db') }).catch(err => { console.error("Failed to seed database", err) })