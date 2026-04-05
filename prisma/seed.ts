import "dotenv/config";
import { PrismaNeon } from "@prisma/adapter-neon";
import { PrismaClient } from "../src/generated/prisma";

const adapter = new PrismaNeon({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

async function main() {
  const module1 = await prisma.module.create({
    data: {
      title: "Introduction to the Course",
      description:
        "Get familiar with the course structure, goals, and what you will learn throughout the program.",
      order: 1,
      lessons: {
        create: [
          {
            title: "Welcome & Course Overview",
            subtitle: "What to expect and how to get the most out of this course",
            content:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
            readTime: 5,
            order: 1,
          },
          {
            title: "Setting Up Your Environment",
            subtitle: "Install and configure the tools you need to follow along",
            content:
              "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
            readTime: 8,
            order: 2,
          },
        ],
      },
    },
  });

  const module2 = await prisma.module.create({
    data: {
      title: "Core Concepts",
      description:
        "Dive into the fundamental concepts that underpin everything else in the course.",
      order: 2,
      lessons: {
        create: [
          {
            title: "Understanding the Basics",
            subtitle: "A solid foundation before we go deeper",
            content:
              "Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Vestibulum tortor quam, feugiat vitae, ultricies eget, tempor sit amet, ante. Donec eu libero sit amet quam egestas semper.",
            readTime: 10,
            order: 3,
          },
          {
            title: "Putting It All Together",
            subtitle: "Apply what you've learned in a practical exercise",
            content:
              "Aenean ultricies mi vitae est. Mauris placerat eleifend leo. Quisque sit amet est et sapien ullamcorper pharetra. Vestibulum erat wisi, condimentum sed, commodo vitae, ornare sit amet, wisi.",
            readTime: 12,
            order: 4,
          },
        ],
      },
    },
  });

  console.log("Seeded modules:", module1.title, "&", module2.title);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
