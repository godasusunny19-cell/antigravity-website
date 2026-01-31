const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
    const hashedPassword = await bcrypt.hash("admin123", 10);

    const admin = await prisma.user.upsert({
        where: { email: "admin@finlux.com" },
        update: {},
        create: {
            email: "admin@finlux.com",
            name: "System Admin",
            password: hashedPassword,
            role: "ADMIN",
        },
    });

    const lender = await prisma.user.upsert({
        where: { email: "lender@finlux.com" },
        update: {},
        create: {
            email: "lender@finlux.com",
            name: "John Lender",
            password: hashedPassword,
            role: "LENDER",
        },
    });

    const borrower = await prisma.user.upsert({
        where: { email: "borrower@finlux.com" },
        update: {},
        create: {
            email: "borrower@finlux.com",
            name: "Alice Borrower",
            password: hashedPassword,
            role: "BORROWER",
        },
    });

    console.log("Seeding complete:");
    console.log({ admin, lender, borrower });
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
