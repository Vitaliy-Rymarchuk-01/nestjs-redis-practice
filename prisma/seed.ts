import { PrismaClient } from "./generated";



const prisma = new PrismaClient();

async function main() {
  const products = Array.from({ length: 10 }).map((_, i) => ({
    name: `Product ${i + 1}`,
    description: `Description for product ${i + 1}`,
    price: parseFloat((Math.random() * 100).toFixed(2)),
    inStock: Math.random() > 0.2, // 80% chance in stock
  }));

  for (const product of products) {
    await prisma.product.create({ data: product });
  }

  console.log('Seeded 10 products');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
