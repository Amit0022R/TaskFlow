import { currentUser } from "@clerk/nextjs/server";
import { prisma } from "@/src/lib/prisma";

export async function POST() {
    const user = await currentUser();

    if (!user) {
        return Response.json(
            { message: "Unauthorized" },
            { status: 401 }
        );
    }

    let dbUser = await prisma.user.findUnique({
        where: { clerkId: user.id },
    });

    if (!dbUser) {
        const userCount = await prisma.user.count();

        dbUser = await prisma.user.create({
            data: {
                clerkId: user.id,
                email: user.emailAddresses[0].emailAddress,
                name: user.fullName || "",
                role: userCount === 0 ? "ADMIN" : "MEMBER",
            },
        });
    }

    return Response.json({ role: dbUser.role });
}
