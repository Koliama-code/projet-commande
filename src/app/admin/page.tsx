
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === 'Kri' && password === '12345') {
      // NOTE: In a real app, you'd use a more secure method for session management.
      // For this example, we'll use localStorage.
      localStorage.setItem('isAdmin', 'true');
      router.push('/kri');
    } else {
      setError('Nom d\'utilisateur ou mot de passe incorrect.');
    }
  };

  return (
    <div className="bg-gray-800 min-h-screen flex items-center justify-center">
      <div className="bg-gray-900 p-10 rounded-2xl shadow-2xl max-w-md w-full">
        <h1 className="text-4xl font-extrabold text-center text-white mb-8">Connexion Admin</h1>
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-lg font-semibold text-gray-300 mb-2">Nom d'utilisateur</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-5 py-4 bg-gray-700 border border-gray-600 rounded-lg text-lg text-white focus:ring-4 focus:ring-blue-500 focus:border-blue-500 transition-shadow"
              required
            />
          </div>
          <div>
            <label className="block text-lg font-semibold text-gray-300 mb-2">Mot de passe</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-5 py-4 bg-gray-700 border border-gray-600 rounded-lg text-lg text-white focus:ring-4 focus:ring-blue-500 focus:border-blue-500 transition-shadow"
              required
            />
          </div>
          {error && <p className="text-red-500 text-center">{error}</p>}
          <button type="submit" className="bg-blue-600 text-white font-extrabold py-4 px-8 rounded-lg text-xl hover:bg-blue-700 transition-transform duration-300 transform hover:scale-105 w-full shadow-2xl">
            Se connecter
          </button>
        </form>
      </div>
    </div>
  );
}
