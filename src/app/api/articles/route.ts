import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import prisma from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = searchParams.get("limit");
    const status = searchParams.get("status");

    const query: any = {
      orderBy: { createdAt: 'desc' },
    };

    if (limit) {
      query.take = parseInt(limit, 10);
    }
    if (status) {
      query.where = { status };
    }

    const articles = await prisma.article.findMany(query);
    return NextResponse.json(articles);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { title, excerpt, body: content, category, author, status } = body;

    const article = await prisma.article.create({
      data: {
        title,
        excerpt,
        body: content,
        category,
        author: author || (session?.user as any)?.email || "Admin",
        status: status || "DRAFT"
      },
    });

    return NextResponse.json(article);
  } catch (error: any) {
    console.error("POST ARTICLE ERROR:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
