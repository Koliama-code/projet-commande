
'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import { createOrder } from '../actions';

export default function CheckoutPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const cart = JSON.parse(searchParams.get('cart') || '[]');
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const order = await createOrder(name, address, cart);
    router.push(`/confirmation?order=${encodeURIComponent(JSON.stringify(order))}`);
  };

  return (
    <div className="bg-gray-800 min-h-screen py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-5xl sm:text-6xl font-extrabold text-center text-white mb-16">Valider ma commande</h1>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-12">
          
          {/* Section Récapitulatif */}
          <div className="bg-gray-900 p-8 rounded-2xl shadow-xl">
            <h2 className="text-4xl font-bold text-white mb-8 border-b border-gray-700 pb-4">Récapitulatif</h2>
            <div className="space-y-5 pr-2 max-h-[60vh] overflow-y-auto">
                {cart.map(item => (
                <div key={item.id} className="flex justify-between items-start text-lg">
                    <div>
                        <p className="font-bold text-white">{item.name}</p>
                        <p className="text-gray-400 text-base">Quantité : {item.quantity}</p>
                    </div>
                    <p className="font-semibold text-white text-xl">{item.price * item.quantity} FC</p>
                </div>
                ))}
            </div>
            <hr className="my-6 border-gray-700" />
            <div className="flex justify-between font-extrabold text-3xl text-white">
                <span>Total à payer</span>
                <span>{total} FC</span>
            </div>
          </div>

          {/* Section Formulaire */}
          <div className="bg-gray-900 p-8 rounded-2xl shadow-xl">
            <h2 className="text-4xl font-bold text-white mb-8 border-b border-gray-700 pb-4">Informations de livraison</h2>
            <form onSubmit={handleSubmit} className="space-y-8">
                <div>
                    <label htmlFor="name" className="block text-xl font-semibold text-gray-200 mb-3">Nom et Prénom</label>
                    <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-5 py-4 bg-gray-700 border border-gray-600 rounded-lg text-lg text-white focus:ring-4 focus:ring-blue-500 focus:border-blue-500 transition-shadow" required />
                </div>
                <div>
                    <label htmlFor="address" className="block text-xl font-semibold text-gray-200 mb-3">Adresse Complète</label>
                    <textarea id="address" value={address} onChange={(e) => setAddress(e.target.value)} className="w-full px-5 py-4 bg-gray-700 border border-gray-600 rounded-lg text-lg h-32 text-white focus:ring-4 focus:ring-blue-500 focus:border-blue-500 transition-shadow" required></textarea>
                </div>
                <button type="submit" className="bg-blue-600 text-white font-extrabold py-5 px-8 rounded-lg text-2xl hover:bg-blue-700 transition-transform duration-300 transform hover:scale-105 w-full shadow-2xl">
                    Confirmer et Payer
                </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
