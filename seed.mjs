import fs from 'fs';
import path from 'path';
import mongoose from 'mongoose';

// Minimal script to seed the database
async function seed() {
  try {
    // Read .env.local manually
    const envPath = path.resolve('.env.local');
    if (fs.existsSync(envPath)) {
      const envFile = fs.readFileSync(envPath, 'utf8');
      envFile.split('\n').forEach(line => {
        const match = line.match(/^([^=]+)=(.*)$/);
        if (match) {
          process.env[match[1]] = match[2].trim();
        }
      });
    }

    const uri = process.env.MONGODB_URI;
    if (!uri) {
      console.error('Error: MONGODB_URI not found in .env.local');
      process.exit(1);
    }

    console.log('Connecting to MongoDB...');
    await mongoose.connect(uri, {
      dbName: process.env.MONGODB_DB || "simple-shop",
      autoIndex: true,
    });

    const productSchema = new mongoose.Schema(
      {
        name: { type: String, required: true },
        description: { type: String, default: "" },
        price: { type: Number, required: true },
        imageUrl: { type: String, default: "" },
      },
      { versionKey: false }
    );

    const ProductModel = mongoose.models.Product || mongoose.model("Product", productSchema);

    console.log('Clearing existing products...');
    await ProductModel.deleteMany({});

    console.log('Seeding products...');
    const products = [
      {
        name: "Minimalist Desk Lamp",
        description: "A beautifully simple desk lamp with adjustable brightness. Perfect for any modern workspace. Crafted from high-grade aluminum.",
        price: 89.99,
        imageUrl: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      },
      {
        name: "Ceramic Coffee Mug",
        description: "Hand-thrown ceramic mug with a matte finish. Holds 12oz of your favorite beverage. Microwave and dishwasher safe.",
        price: 24.50,
        imageUrl: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      },
      {
        name: "Leather Notebook",
        description: "Premium full-grain leather journal with 200 pages of acid-free paper. Lies completely flat when open.",
        price: 45.00,
        imageUrl: "https://images.unsplash.com/photo-1544816155-12df9643f363?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      },
      {
        name: "Mechanical Keyboard",
        description: "Tenkeyless layout with tactile switches. Features a solid aluminum frame and custom PBT keycaps.",
        price: 149.00,
        imageUrl: "https://images.unsplash.com/photo-1595225476474-87563907a212?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      },
      {
        name: "Wireless Headphones",
        description: "Over-ear headphones with active noise cancellation and 30 hours of battery life. Incredibly comfortable.",
        price: 299.99,
        imageUrl: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      },
      {
        name: "Canvas Backpack",
        description: "Water-resistant canvas backpack with a dedicated 15-inch laptop sleeve and plenty of organization pockets.",
        price: 110.00,
        imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      }
    ];

    await ProductModel.insertMany(products);
    console.log(`Successfully seeded ${products.length} products.`);

    await mongoose.disconnect();
    console.log('Done.');
  } catch (err) {
    console.error('Seeding failed:', err);
    process.exit(1);
  }
}

seed();
