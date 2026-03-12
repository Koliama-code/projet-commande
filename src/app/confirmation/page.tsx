
'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

// Icône de succès pour la confirmation
const SuccessIcon = () => (
    <svg className="w-24 h-24 mx-auto text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
);

// Icône WhatsApp
const WhatsAppIcon = () => (
    <svg className="w-8 h-8 mr-3" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99-.001-3.956-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.886-.001 2.269.655 4.357 1.849 6.08l-.509 1.85h1.995l.493-.263z"/></svg>
);

export default function ConfirmationPage() {
  const searchParams = useSearchParams();
  const order = JSON.parse(searchParams.get('order') || 'null');

  // Gestion d'une commande invalide
  if (!order) {
    return (
        <div className="bg-gray-800 min-h-screen flex items-center justify-center px-4">
            <div className="text-center bg-gray-900 p-12 rounded-2xl shadow-2xl max-w-lg mx-auto">
                <h1 className="text-5xl font-extrabold text-red-600 mb-6">Erreur de Commande</h1>
                <p className="text-gray-300 text-xl mb-8">Nous n&apos;avons pas pu retrouver les détails de votre commande. Veuillez réessayer depuis votre panier.</p>
                <Link href="/produits" className="bg-blue-600 text-white font-bold py-4 px-10 rounded-full text-xl hover:bg-blue-700 transition-transform duration-300 transform hover:scale-105 inline-block">
                    Retourner à la boutique
                </Link>
            </div>
      </div>
    );
  }

  const total = order.items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const whatsappMessage = `Bonjour, je souhaite confirmer ma commande n°${order.id}.\n\n*Récapitulatif :*\n${order.items.map(item => `- ${item.name} (x${item.quantity}) : ${item.price * item.quantity} FC`).join('\n')}\n\n*Total : ${total} FC*\n\n*Client :* ${order.customer}\n*Adresse :* ${order.address}`;
  const whatsappUrl = `https://wa.me/+243998525877?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="bg-gray-800 min-h-screen py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-gray-900 p-10 sm:p-12 rounded-3xl shadow-2xl">
        <div className="text-center mb-12">
            <SuccessIcon />
            <h1 className="text-5xl sm:text-6xl font-extrabold text-white mt-6">Commande validée !</h1>
            <p className="text-xl text-gray-300 mt-4">Votre commande <span className="font-bold text-white">n°{order.id}</span> a été enregistrée.</p>
        </div>

        <div className="border-t-2 border-b-2 border-gray-700 py-8 my-8">
            <h2 className="text-3xl font-bold text-white mb-6 text-center">Détails de la commande</h2>
            <div className="space-y-5">
                {order.items.map(item => (
                <div key={item.id} className="flex justify-between items-center text-xl bg-gray-800 p-4 rounded-lg">
                    <span className="font-semibold text-white">{item.name} <span className="text-gray-400 font-normal">x {item.quantity}</span></span>
                    <span className="font-bold text-white">{item.price * item.quantity} FC</span>
                </div>
                ))}
            </div>
            <hr className="my-6 border-gray-700" />
            <div className="flex justify-between font-extrabold text-3xl text-white">
                <span className="text-white">Total Payé</span>
                <span className="text-white">{total} FC</span>
            </div>
        </div>

        <div className="mb-10 bg-gray-800 p-6 rounded-lg">
            <h2 className="text-3xl font-bold text-white mb-4">Livraison</h2>
            <p className="text-xl text-white"><strong>Nom :</strong> {order.customer}</p>
            <p className="text-xl text-white"><strong>Adresse :</strong> {order.address}</p>
        </div>

        <div className="text-center">
             <p className="text-xl text-gray-300 mb-6">Pour finaliser, veuillez confirmer votre commande via WhatsApp.</p>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="bg-green-600 text-white font-extrabold py-5 px-12 rounded-full text-2xl inline-flex items-center hover:bg-green-700 transition-transform duration-300 transform hover:scale-105 shadow-xl">
                <WhatsAppIcon />
                Confirmer sur WhatsApp
            </a>
            <Link href="/produits" className="block mt-8 text-lg text-blue-400 hover:text-blue-500 transition duration-300 font-medium">
              Continuer mes achats
            </Link>
        </div>

      </div>
    </div>
  );
}
