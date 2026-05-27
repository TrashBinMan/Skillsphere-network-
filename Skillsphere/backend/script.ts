import { prisma } from "./lib/prisma";

async function main() {
  const user = await prisma.user.findUnique({
    where: { email: "alice@prisma.io" }
  });

  if (!user) {
    const createdUser = await prisma.user.create({
      data: {
        email: "alice@prisma.io",
        posts: {
          create: {
            title: "Hello World",
            content: "This is my first post!",
            published: true,
          },
        },
      },
      include: {
        posts: true,
      },
    });
    console.log("Created user:", createdUser);
  } else {
    console.log("User already exists:", user);
  }

  const allUsers = await prisma.user.findMany({
    include: {
      posts: true,
    },
  });
  console.log("All users:", JSON.stringify(allUsers, null, 2));
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });