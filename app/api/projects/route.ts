import { currentUser } from "@clerk/nextjs/server";
import { prisma } from "@/src/lib/prisma";

export async function POST(req: Request) {
    try {
        const user = await currentUser();

        if (!user) {
            return Response.json(
                { message: "Unauthorized" },
                { status: 401 }
            );
        }

        const body = await req.json();

        const { title, description } = body;

        if (!title) {
            return Response.json(
                { message: "Title is required" },
                { status: 400 }
            );
        }

        const dbUser = await prisma.user.findUnique({
            where: {
                clerkId: user.id,
            },
        });

        if (!dbUser) {
            return Response.json(
                { message: "User not found" },
                { status: 404 }
            );
        }

        if (dbUser.role !== "ADMIN") {
            return Response.json(
                { message: "Forbidden: Admins only" },
                { status: 403 }
            );
        }

        const project = await prisma.project.create({
            data: {
                title,
                description,
                createdById: dbUser.id,
            },
        });

        return Response.json(project);

    } catch (error) {
        console.log(error);

        return Response.json(
            { message: "Server Error" },
            { status: 500 }
        );
    }
}

export async function GET() {
    try {
        const projects = await prisma.project.findMany({
            orderBy: {
                createdAt: "desc",
            },
        });

        return Response.json(projects);

    } catch (error) {
        return Response.json(
            { message: "Server Error" },
            { status: 500 }
        );
    }
}