console.log('Starting...');

import { prisma } from './lib/prisma';

async function main() {
  console.log('Querying...');
  const count = await prisma.user.count();
  console.log('Connected, user count:', count);
}

main()
  .catch((err) => {
    console.error('FAILED:', err);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());