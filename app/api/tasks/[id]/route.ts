import { currentUser } from "@clerk/nextjs/server";
import { prisma } from "@/src/lib/prisma";

export async function PATCH(
    req: Request,
    context: { params: Promise<{ id: string }> }
) {
    try {
        const user = await currentUser();

        if (!user) {
            return Response.json(
                { message: "Unauthorized" },
                { status: 401 }
            );
        }

        const dbUser = await prisma.user.findUnique({
            where: { clerkId: user.id },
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

        const { id } = await context.params;
        const body = await req.json();
        const { status } = body;

        const updatedTask = await prisma.task.update({
            where: { id },
            data: { status },
        });

        return Response.json(updatedTask);

    } catch (error) {
        console.log(error);

        return Response.json(
            { message: "Server Error" },
            { status: 500 }
        );
    }
}