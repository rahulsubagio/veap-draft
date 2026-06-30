"use server";

import { PrismaClient } from "@/generated/prisma/client";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

export async function getUsers() {
  return await prisma.user.findMany({
    select: {
      id: true,
      email: true,
      role: true,
      createdAt: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}

export async function createUser(data: FormData) {
  const email = data.get("email")?.toString();
  const password = data.get("password")?.toString();
  const role = data.get("role")?.toString() || "USER";

  if (!email || !password) return;

  try {
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) return;

    const hashedPassword = await bcrypt.hash(password, 10);

    await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        role,
      },
    });

    revalidatePath("/dashboard/users");
  } catch (err) {
    // silently fail for now
  }
}

export async function deleteUser(id: string) {
  try {
    await prisma.user.delete({
      where: { id },
    });
    revalidatePath("/dashboard/users");
  } catch (err) {
    // silently fail
  }
}
