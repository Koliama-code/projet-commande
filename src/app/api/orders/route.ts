
import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

const ordersFilePath = path.join(process.cwd(), 'src', 'lib', 'orders.json');

// Fonction pour lire les commandes
async function getOrders() {
    try {
        const data = await fs.readFile(ordersFilePath, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        // Si le fichier n'existe pas, retourner un tableau vide
        if (error.code === 'ENOENT') {
            return [];
        }
        throw error;
    }
}

// Fonction pour écrire les commandes
async function writeOrders(orders) {
    await fs.writeFile(ordersFilePath, JSON.stringify(orders, null, 2));
}

// Générer un nouvel ID de commande séquentiel
function generateNewId(orders) {
    const lastOrder = orders.reduce((max, o) => {
        const idNum = parseInt(o.id.replace('CMD', ''));
        return idNum > max ? idNum : max;
    }, 0);
    const newId = `CMD${String(lastOrder + 1).padStart(3, '0')}`;
    return newId;
}

// Calculer le total de la commande
function calculateTotal(items) {
    return items.reduce((acc, item) => {
        const price = typeof item.price === 'number' ? item.price : 0;
        return acc + price * item.quantity;
    }, 0);
}

// Route pour créer une nouvelle commande
export async function POST(request) {
    const newOrder = await request.json();
    const orders = await getOrders();

    // Préparation de la nouvelle commande
    const orderToSave = {
        id: generateNewId(orders),
        ...newOrder,
        date: new Date().toISOString(),
        total: calculateTotal(newOrder.items),
        status: 'Lancée' // Statut initial
    };

    orders.push(orderToSave);
    await writeOrders(orders);

    return NextResponse.json(orderToSave, { status: 201 });
}

// Route pour mettre à jour le statut d'une commande
export async function PUT(request) {
    const { orderId, status } = await request.json();
    const orders = await getOrders();

    const orderIndex = orders.findIndex(o => o.id === orderId);
    if (orderIndex === -1) {
        return NextResponse.json({ message: 'Commande non trouvée' }, { status: 404 });
    }

    orders[orderIndex].status = status;
    await writeOrders(orders);

    return NextResponse.json(orders[orderIndex]);
}

// Route pour récupérer toutes les commandes
export async function GET() {
    const orders = await getOrders();
    return NextResponse.json(orders);
}
