
"use server";

import { revalidatePath } from "next/cache";
import { promises as fs } from "fs";
import path from "path";

export async function createOrder(name, address, cart) {
  const ordersFilePath = path.join(process.cwd(), "src", "lib", "orders.json");
  const ordersData = await fs.readFile(ordersFilePath);
  const orders = JSON.parse(ordersData);

  const newOrder = {
    id: orders.length > 0 ? Math.max(...orders.map(o => o.id)) + 1 : 1,
    customer: name,
    address: address,
    date: new Date().toISOString(),
    total: cart.reduce((acc, item) => acc + item.price * item.quantity, 0),
    items: cart,
    status: "Lancée",
  };

  orders.push(newOrder);

  await fs.writeFile(ordersFilePath, JSON.stringify(orders, null, 2));

  revalidatePath("/admin");

  return newOrder;
}

export async function updateOrderStatus(orderId, status) {
  const ordersFilePath = path.join(process.cwd(), "src", "lib", "orders.json");
  const ordersData = await fs.readFile(ordersFilePath);
  const orders = JSON.parse(ordersData);

  const orderIndex = orders.findIndex((order) => order.id === orderId);

  if (orderIndex !== -1) {
    orders[orderIndex].status = status;
    await fs.writeFile(ordersFilePath, JSON.stringify(orders, null, 2));
    revalidatePath("/admin");
  }
}
