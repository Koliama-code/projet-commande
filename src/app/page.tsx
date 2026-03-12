
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="bg-gray-800 text-gray-200">
      {/* Hero Section */}
      <div className="bg-gray-900 text-white">
        <div className="container mx-auto px-6 py-24 flex flex-col items-center text-center">
          <h1 className="text-5xl font-extrabold mb-4">Bienvenue chez Krishna</h1>
          <p className="text-xl mb-8 max-w-2xl">
            Découvrez nos pâtisseries artisanales, préparées avec amour et des ingrédients de la plus haute qualité. Chaque bouchée est une célébration de saveurs.
          </p>
          <Link href="/produits" className="bg-white text-gray-900 font-bold py-3 px-8 rounded-full uppercase hover:bg-gray-200 transition duration-300">
            Voir nos créations
          </Link>
        </div>
      </div>

      {/* Best Sellers Section */}
      <div className="py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12 text-white">Nos Incontournables</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Product 1 */}
            <div className="bg-gray-700 rounded-lg shadow-lg overflow-hidden">
              <img src="https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Gâteau au chocolat" className="w-full h-64 object-cover"/>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-white">Gâteau au Chocolat</h3>
                <p className="text-gray-400 mb-4">Un classique indémodable pour tous les amateurs de chocolat.</p>
                <Link href="/produits" className="text-white font-semibold hover:underline">Découvrir</Link>
              </div>
            </div>
            {/* Product 2 */}
            <div className="bg-gray-700 rounded-lg shadow-lg overflow-hidden">
              <img src="https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Cupcakes variés" className="w-full h-64 object-cover"/>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-white">Cupcakes Variés</h3>
                <p className="text-gray-400 mb-4">Une sélection de cupcakes colorés et savoureux pour toutes les occasions.</p>
                <Link href="/produits" className="text-white font-semibold hover:underline">Découvrir</Link>
              </div>
            </div>
            {/* Product 3 */}
            <div className="bg-gray-700 rounded-lg shadow-lg overflow-hidden">
              <img src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Macarons" className="w-full h-64 object-cover"/>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-white">Macarons Assortis</h3>
                <p className="text-gray-400 mb-4">Laissez-vous tenter par la finesse et la délicatesse de nos macarons.</p>
                <Link href="/produits" className="text-white font-semibold hover:underline">Découvrir</Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* About Us Section */}
      <div className="bg-gray-900 text-white">
        <div className="container mx-auto px-6 py-16 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-8 md:mb-0">
            <img src="https://plus.unsplash.com/premium_photo-1663852297514-24231b53888e?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Pâtissier" className="rounded-lg shadow-2xl"/>
          </div>
          <div className="md:w-1/2 md:pl-12 text-center md:text-left">
            <h2 className="text-3xl font-bold mb-4">Notre Passion, Votre Plaisir</h2>
            <p className="mb-6">
              Chez Krishna, nous croyons que la pâtisserie est un art. C'est pourquoi nous sélectionnons rigoureusement nos ingrédients et mettons tout notre savoir-faire en œuvre pour vous offrir des moments de pur bonheur gustatif. Notre équipe de pâtissiers passionnés travaille chaque jour pour innover et vous surprendre.
            </p>
            <a href="https://wa.me/+243998525877" target="_blank" rel="noopener noreferrer" className="bg-white text-gray-900 font-bold py-3 px-8 rounded-full uppercase hover:bg-gray-200 transition duration-300">
              Contactez-nous
            </a>
          </div>
        </div>
      </div>

      {/* Call to Action Section */}
      <div className="bg-gray-800 py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Prêt à commander?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            N'attendez plus pour savourer nos délices. Commandez en ligne dès maintenant et régalez-vous !
          </p>
          <Link href="/produits" className="bg-white text-gray-900 font-bold py-3 px-8 rounded-full uppercase hover:bg-gray-200 transition duration-300">
            Commander maintenant
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-6 text-center">
          <p>&copy; 2024 Krishna. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  );
}
