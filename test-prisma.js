const { PrismaClient } = require('./src/generated/prisma/client');
const { Pool } = require('pg');
const { PrismaPg } = require('@prisma/adapter-pg');
require('dotenv').config({ path: '.env' });

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function test() {
  try {
    const article = await prisma.article.create({
      data: {
        title: "Test Article",
        excerpt: "Test excerpt",
        body: "Test body content",
        category: "Test",
        author: "Admin",
        status: "DRAFT"
      },
    });
    console.log("Success:", article);
  } catch (error) {
    console.error("PRISMA ERROR:", error);
  }
}

test();
