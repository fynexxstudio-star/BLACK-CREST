const { PrismaClient } = require("@prisma/client");

(async () => {
    const db = new PrismaClient();

    try {
        // Clear existing data
        await db.orderItem.deleteMany();
        await db.order.deleteMany();
        await db.wishlist.deleteMany();
        await db.product.deleteMany();
        await db.category.deleteMany();

        // Create Categories
        const categories = await Promise.all([
            db.category.create({
                data: { name: "Suits & Blazers", slug: "suits-blazers" },
            }),
            db.category.create({
                data: { name: "Outerwear", slug: "outerwear" },
            }),
            db.category.create({
                data: { name: "Accessories", slug: "accessories" },
            }),
            db.category.create({
                data: { name: "Leather Goods", slug: "leather-goods" },
            }),
        ]);

        // Create Products
        const products = [
            {
                name: "MIDNIGHT EDITION BLAZER",
                description: "The cornerstone of executive presence. Hand-finished Italian wool with mother-of-pearl buttons. Tailored for the modern leader who refuses compromise.",
                price: 1850.00,
                inventory: 12,
                images: ["/images/midnight_blazer.png"],
                materials: "100% Italian Virgin Wool",
                fit: "Contemporary Tailored",
                care: "Dry clean only. Store on wooden hanger.",
                collection: "Midnight Edition",
                isFeatured: true,
                categoryId: categories[0].id,
            },
            {
                name: "SILVERLINE TITANIUM WATCH",
                description: "Precision-engineered timekeeping with a brushed titanium case and platinum markers. A mark of distinction for the modern leader.",
                price: 5400.00,
                inventory: 5,
                images: ["/images/silverline_watch.png"],
                materials: "Brushed Titanium, Sapphire Crystal",
                fit: "42mm Case Width",
                care: "Water resistant to 100m.",
                collection: "Silverline Drop",
                isFeatured: true,
                categoryId: categories[2].id,
            },
            {
                name: "SIGNATURE LEATHER BRIEFCASE",
                description: "Architectural silhouette in full-grain calf leather. Engineered to carry the weight of executive decisions.",
                price: 2400.00,
                inventory: 8,
                images: ["/images/hero_new.png"],
                materials: "Full-Grain Italian Calf Leather",
                fit: "16\" x 12\" x 4\"",
                care: "Avoid moisture. Treat with premium leather balm.",
                collection: "Crest Classics",
                isFeatured: true,
                categoryId: categories[3].id,
            },
            {
                name: "EXECUTIVE TRENCH COAT",
                description: "Weather-resistant gabardine with a tailored profile. Essential protection for the urban commute.",
                price: 1250.00,
                inventory: 15,
                images: ["/images/midnight_blazer.png"],
                materials: "Water-Repellent Cotton Blend",
                fit: "Modern Slim",
                care: "Professional clean only.",
                collection: "Midnight Edition",
                isFeatured: false,
                categoryId: categories[1].id,
            },
            {
                name: "STERLING SILVER CUFFLINKS",
                description: "Precision-milled hallmark silver with crest engraving. Minimalist luxury for the wrist.",
                price: 450.00,
                inventory: 25,
                images: ["/images/silverline_watch.png"],
                materials: "925 Sterling Silver",
                fit: "Standard",
                care: "Polish with silver cloth.",
                collection: "Silverline Drop",
                isFeatured: false,
                categoryId: categories[2].id,
            },
        ];

        for (const product of products) {
            await db.product.create({
                data: product,
            });
        }

        console.log("Database seeded successfully.");
    } catch (e) {
        console.error(e);
        process.exit(1);
    } finally {
        await db.$disconnect();
    }
})();

