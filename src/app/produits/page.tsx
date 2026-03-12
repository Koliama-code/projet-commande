
'use client';

import { useState } from 'react';
import products from '../../lib/products.json';
import Link from 'next/link';

// Icône pour le panier
const CartIcon = () => (
    <svg className="w-6 h-6 inline-block mr-2 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
);

export default function ProductsPage() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    if (typeof product.price !== 'number') return;

    setCart(prevCart => {
      const existingProduct = prevCart.find(item => item.id === product.id);
      if (existingProduct) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  const productsByCategory = products.reduce((acc, product) => {
    (acc[product.category] = acc[product.category] || []).push(product);
    return acc;
  }, {});

  return (
    <div className="bg-gray-800 text-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-5xl md:text-6xl font-extrabold text-center text-white mb-16">Nos Produits</h1>

        {Object.entries(productsByCategory).map(([category, productsInCategory]) => (
          <div key={category} className="mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-10 text-center tracking-wide">{category}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10 justify-items-center">
              {productsInCategory.map(product => (
                 <div key={product.id} className="bg-gray-700 rounded-2xl shadow-lg overflow-hidden flex flex-col w-full max-w-sm transform hover:-translate-y-2 transition-transform duration-300">
                    <div className="relative w-full h-64">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                        {typeof product.price !== 'number' && (
                            <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center">
                                <span className="text-white text-lg font-bold px-4 py-2 rounded-lg bg-blue-500">Sur Commande</span>
                            </div>
                        )}
                    </div>
                    <div className="p-6 flex-grow flex flex-col items-center">
                        <h3 className="text-2xl font-bold mb-2 text-white text-center">{product.name}</h3>
                        <p className="text-xl font-semibold text-gray-300 mb-4">{typeof product.price === 'number' ? `${product.price} FC` : ''}</p>
                        <button
                            onClick={() => addToCart(product)}
                            disabled={typeof product.price !== 'number'}
                            className={`text-white font-bold py-3 px-6 rounded-lg mt-auto w-full transition duration-300 ${typeof product.price !== 'number' ? 'bg-gray-500 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}>
                            {typeof product.price !== 'number' ? 'Indisponible' : 'Ajouter au panier'}
                        </button>
                    </div>
              </div>
              ))}
            </div>
          </div>
        ))}

        {cart.length > 0 && (
          <div className="fixed bottom-6 right-6 w-96 bg-gray-900 rounded-2xl shadow-2xl p-6 border-t-8 border-blue-500 z-50 transform transition-transform duration-300">
            <div className="flex items-center mb-4">
                <CartIcon />
                <h2 className="text-3xl font-bold text-white">Mon Panier</h2>
            </div>
            <div className="max-h-60 overflow-y-auto pr-2 space-y-3">
              {cart.map(item => (
                <li key={item.id} className="flex justify-between items-center text-lg">
                  <span className="font-medium text-gray-200">{item.name} <span className="text-gray-400">x{item.quantity}</span></span>
                  <span className="font-bold text-white">{item.price * item.quantity} FC</span>
                </li>
              ))}
            </div>
            <hr className="my-4 border-gray-700" />
            <div className="flex justify-between items-center font-bold text-2xl mb-5">
              <span className="text-gray-200">Total :</span>
              <span className="text-white">{cart.reduce((acc, item) => acc + item.price * item.quantity, 0)} FC</span>
            </div>
            <Link
              href={`/checkout?cart=${encodeURIComponent(JSON.stringify(cart))}`}
              className="bg-green-600 text-white font-extrabold py-4 px-6 rounded-lg hover:bg-green-700 transition duration-300 block text-center w-full text-xl">
              Commander
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
