import mongoose from "mongoose";

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("Please define the MONGODB_URI environment variable inside .env.local");
}

const cached = globalThis.__mongooseCached || { conn: null, promise: null };
if (!globalThis.__mongooseCached) {
  globalThis.__mongooseCached = cached;
}

async function connectToDatabase() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(uri, {
      dbName: process.env.MONGODB_DB || "simple-shop",
      autoIndex: true,
    });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, default: "" },
    price: { type: Number, required: true },
    imageUrl: { type: String, default: "" },
  },
  { versionKey: false }
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
  },
  { versionKey: false }
);

const ProductModel = mongoose.models.Product || mongoose.model("Product", productSchema);
const UserModel = mongoose.models.User || mongoose.model("User", userSchema);

function normalizeProduct(doc) {
  return {
    id: doc._id.toString(),
    name: doc.name,
    description: doc.description ?? "",
    price: doc.price,
    imageUrl: doc.imageUrl ?? "",
  };
}

function normalizeUser(doc) {
  return {
    id: doc._id.toString(),
    name: doc.name,
    email: doc.email,
    password: doc.password,
  };
}

export async function getProducts() {
  await connectToDatabase();
  const products = await ProductModel.find().lean();
  return products.map(normalizeProduct);
}

export async function addProduct(product) {
  await connectToDatabase();
  const created = await ProductModel.create(product);
  return normalizeProduct(created);
}

export async function getProductById(id) {
  await connectToDatabase();
  try {
    const product = await ProductModel.findById(id).lean();
    return product ? normalizeProduct(product) : null;
  } catch {
    return null;
  }
}

export async function updateProduct(id, data) {
  await connectToDatabase();
  try {
    const updated = await ProductModel.findByIdAndUpdate(id, data, { new: true }).lean();
    return updated ? normalizeProduct(updated) : null;
  } catch {
    return null;
  }
}

export async function deleteProduct(id) {
  await connectToDatabase();
  try {
    const deleted = await ProductModel.findByIdAndDelete(id).lean();
    return deleted ? true : false;
  } catch {
    return false;
  }
}

export async function findUserByEmail(email) {
  await connectToDatabase();
  const user = await UserModel.findOne({ email }).lean();
  return user ? normalizeUser(user) : null;
}

export async function addUser(user) {
  await connectToDatabase();
  const created = await UserModel.create(user);
  return normalizeUser(created);
}
