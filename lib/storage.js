import fs from "fs/promises";
import path from "path";

const dataDir = path.join(process.cwd(), "data");
const productsFile = path.join(dataDir, "products.json");
const usersFile = path.join(dataDir, "users.json");

async function readJson(filePath, fallback) {
  try {
    const content = await fs.readFile(filePath, "utf8");
    return JSON.parse(content);
  } catch {
    await fs.mkdir(dataDir, { recursive: true });
    await fs.writeFile(filePath, JSON.stringify(fallback, null, 2), "utf8");
    return fallback;
  }
}

async function writeJson(filePath, data) {
  await fs.mkdir(dataDir, { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf8");
}

export async function getProducts() {
  return readJson(productsFile, []);
}

export async function saveProducts(products) {
  return writeJson(productsFile, products);
}

export async function getUsers() {
  return readJson(usersFile, []);
}

export async function saveUsers(users) {
  return writeJson(usersFile, users);
}
