
'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Bar, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

// Fonction pour formater en monnaie locale (Francs Congolais)
const formatCurrency = (amount) => {
    if (typeof amount !== 'number') {
        return 'N/A';
    }
    return new Intl.NumberFormat('fr-CD', { style: 'currency', currency: 'CDF' }).format(amount);
};

// Badge de statut stylisé
const StatusBadge = ({ status }) => {
    let colorClass;
    switch (status) {
        case 'Lancée':
            colorClass = 'bg-blue-500 text-white';
            break;
        case 'Acceptée':
            colorClass = 'bg-green-500 text-white';
            break;
        case 'En cours':
            colorClass = 'bg-yellow-500 text-white';
            break;
        case 'Rejetée':
            colorClass = 'bg-red-500 text-white';
            break;
        default:
            colorClass = 'bg-gray-500 text-white';
    }
    return <span className={`px-4 py-2 rounded-full text-base font-semibold ${colorClass}`}>{status}</span>;
};

export default function KriPage() {
    const [orders, setOrders] = useState([]);
    const [filter, setFilter] = useState('all');
    const router = useRouter();

    useEffect(() => {
        const isAdmin = localStorage.getItem('isAdmin');
        if (isAdmin !== 'true') {
            router.push('/admin');
        }
    }, [router]);

    useEffect(() => {
        async function fetchOrders() {
            const res = await fetch('/api/orders');
            const data = await res.json();
            setOrders(data);
        }
        fetchOrders();
    }, []);

    const stats = useMemo(() => ({
        launched: orders.filter(o => o.status === 'Lancée').length,
        accepted: orders.filter(o => o.status === 'Acceptée').length,
        in_progress: orders.filter(o => o.status === 'En cours').length,
        rejected: orders.filter(o => o.status === 'Rejetée').length,
    }), [orders]);

    const filteredOrders = useMemo(() => {
        if (filter === 'all') {
            return orders;
        }
        const statusMapping = {
            launched: 'Lancée',
            accepted: 'Acceptée',
            in_progress: 'En cours',
            rejected: 'Rejetée'
        };
        return orders.filter(o => o.status === statusMapping[filter]);
    }, [orders, filter]);


    const handleStatusChange = async (orderId, newStatus) => {
        const res = await fetch('/api/orders', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ orderId, status: newStatus }),
        });
        if (res.ok) {
            // Mettre à jour l'état local pour refléter le changement
            setOrders(orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
        }
    };

    const chartOptions = {
        plugins: {
            legend: {
                labels: {
                    color: 'white',
                }
            }
        }
    };

    const chartData = {
        labels: ['Lancées', 'Acceptées', 'En cours', 'Rejetées'],
        datasets: [
            {
                label: 'Nombre de Commandes',
                data: [stats.launched, stats.accepted, stats.in_progress, stats.rejected],
                backgroundColor: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444'],
            },
        ],
    };

    return (
        <div className="bg-gray-800 min-h-screen p-8">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-5xl font-extrabold text-white mb-10">Tableau de Bord de Kri</h1>
                
                {/* Cartes de statistiques */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
                    <div className="bg-gray-900 p-6 rounded-2xl shadow-lg cursor-pointer" onClick={() => setFilter('launched')}><h3 className="text-2xl font-bold text-gray-300">Lancées</h3><p className="text-4xl font-extrabold text-blue-500">{stats.launched}</p></div>
                    <div className="bg-gray-900 p-6 rounded-2xl shadow-lg cursor-pointer" onClick={() => setFilter('accepted')}><h3 className="text-2xl font-bold text-gray-300">Acceptées</h3><p className="text-4xl font-extrabold text-green-500">{stats.accepted}</p></div>
                    <div className="bg-gray-900 p-6 rounded-2xl shadow-lg cursor-pointer" onClick={() => setFilter('in_progress')}><h3 className="text-2xl font-bold text-gray-300">En cours</h3><p className="text-4xl font-extrabold text-yellow-500">{stats.in_progress}</p></div>
                    <div className="bg-gray-900 p-6 rounded-2xl shadow-lg cursor-pointer" onClick={() => setFilter('rejected')}><h3 className="text-2xl font-bold text-gray-300">Rejetées</h3><p className="text-4xl font-extrabold text-red-500">{stats.rejected}</p></div>
                </div>

                {/* Tableau des commandes */}
                <div className="bg-gray-900 p-8 rounded-2xl shadow-lg mb-10">
                     <h2 className="text-3xl font-bold text-white mb-6">Commandes Récentes</h2>
                     <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-700">
                            <thead className="bg-gray-800">
                                <tr>
                                    <th className="py-4 px-6 text-left text-lg font-bold text-gray-300 uppercase tracking-wider">Client</th>
                                    <th className="py-4 px-6 text-left text-lg font-bold text-gray-300 uppercase tracking-wider">Date</th>
                                    <th className="py-4 px-6 text-left text-lg font-bold text-gray-300 uppercase tracking-wider">Total</th>
                                    <th className="py-4 px-6 text-left text-lg font-bold text-gray-300 uppercase tracking-wider">Statut</th>
                                    <th className="py-4 px-6 text-left text-lg font-bold text-gray-300 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-gray-900 divide-y divide-gray-700">
                                {filteredOrders.map(order => (
                                    <tr key={order.id} className="hover:bg-gray-800">
                                        <td className="py-5 px-6 whitespace-nowrap text-lg text-gray-200 font-medium">{order.customer}</td>
                                        <td className="py-5 px-6 whitespace-nowrap text-lg text-gray-400">{new Date(order.date).toLocaleDateString('fr-FR')}</td>
                                        <td className="py-5 px-6 whitespace-nowrap text-lg text-gray-200 font-semibold">{formatCurrency(order.total)}</td>
                                        <td className="py-5 px-6 whitespace-nowrap"><StatusBadge status={order.status} /></td>
                                        <td className="py-5 px-6 whitespace-nowrap text-lg font-medium">
                                            <button onClick={() => handleStatusChange(order.id, 'Acceptée')} className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg mr-2 transition-transform transform hover:scale-105">Accepter</button>
                                            <button onClick={() => handleStatusChange(order.id, 'Rejetée')} className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition-transform transform hover:scale-105">Rejeter</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Section des graphiques */}
                 <div className="bg-gray-900 p-8 rounded-2xl shadow-lg">
                    <h2 className="text-3xl font-bold text-white mb-6">Analyse des Ventes</h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div>
                           <h3 className="text-2xl font-bold text-gray-300 mb-4">Distribution des Commandes</h3>
                           <Pie data={chartData} options={chartOptions}/>
                        </div>
                         <div>
                             <h3 className="text-2xl font-bold text-gray-300 mb-4">Ventes par Jour</h3>
                             <Bar data={chartData} options={chartOptions}/>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
