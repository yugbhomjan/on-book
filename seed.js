const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
    const hashedPassword = await bcrypt.hash('admin123', 10);

    const admin = await prisma.user.upsert({
        where: { email: 'admin@example.com' },
        update: {},
        create: {
            email: 'admin@example.com',
            name: 'Admin User',
            password: hashedPassword,
            role: 'ADMIN',
        },
    });

    const booksData = [
        {
            title: 'The Great Gatsby',
            author: 'F. Scott Fitzgerald',
            description: 'A novel set in the Jazz Age that explores themes of wealth and the American Dream.',
            price: 12.99,
            stock: 50,
            category: 'Fiction',
            coverImage: null
        },
        {
            title: 'Clean Code',
            author: 'Robert C. Martin',
            description: 'A Handbook of Agile Software Craftsmanship.',
            price: 34.99,
            stock: 30,
            category: 'Technology',
            coverImage: null
        },
        {
            title: '1984',
            author: 'George Orwell',
            description: 'A dystopian social science fiction novel and cautionary tale.',
            price: 14.50,
            stock: 100,
            category: 'Fiction',
            coverImage: null
        }
    ];

    for (const book of booksData) {
        // We don't have a unique constraint on title+author, so we'll check first or just create if not exists
        // Ideally we'd have a slug or ISBN. For simplicity, let's delete all and recreate, or strict check.
        // Let's go with delete all for development simplicity to ensure clean state
    }

    // Clean state approach for dev
    await prisma.orderItem.deleteMany({});
    await prisma.order.deleteMany({});
    await prisma.book.deleteMany({});

    console.log('Cleared existing books and orders');

    const books = await Promise.all(
        booksData.map(book => prisma.book.create({ data: book }))
    );

    console.log({ admin, booksCreated: books.length });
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
