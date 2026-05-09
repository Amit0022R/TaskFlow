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

        const {
            title,
            description,
            projectId,
        } = body;

        if (!title || !projectId) {
            return Response.json(
                { message: "Missing fields" },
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

        const task = await prisma.task.create({
            data: {
                title,
                description,
                projectId,
                assignedToId: dbUser.id,
            },
        });

        return Response.json(task);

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
        const tasks = await prisma.task.findMany({
            include: {
                project: true,
                assignedTo: true,
            },

            orderBy: {
                createdAt: "desc",
            },
        });

        return Response.json(tasks);

    } catch (error) {
        return Response.json(
            { message: "Server Error" },
            { status: 500 }
        );
    }
}