import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function Sobre() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold mb-4">Sobre Nós</h1>
            <p className="text-xl text-gray-100">
              Conheça nossa história e o que nos torna especiais
            </p>
          </div>
        </section>

        {/* História */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <img
                  src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800"
                  alt="Pousada"
                  className="rounded-lg shadow-lg"
                />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-6">Nossa História</h2>
                <p className="text-gray-600 mb-4">
                  Fundada com amor e dedicação, nossa pousada nasceu do sonho de oferecer 
                  uma experiência única de hospitalidade. Localizada em um ambiente 
                  privilegiado, combinamos conforto, natureza e acolhimento.
                </p>
                <p className="text-gray-600 mb-4">
                  Ao longo dos anos, nos tornamos referência em hospedagem, sempre 
                  priorizando o bem-estar e a satisfação dos nossos hóspedes.
                </p>
                <p className="text-gray-600">
                  Cada detalhe foi pensado para proporcionar momentos inesquecíveis e 
                  uma estadia verdadeiramente especial.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Benefícios */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
              Por que escolher nossa pousada?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-3 text-primary-600">
                  Ambiente Acolhedor
                </h3>
                <p className="text-gray-600">
                  Espaços cuidadosamente decorados para seu máximo conforto e relaxamento.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-3 text-primary-600">
                  Atendimento Personalizado
                </h3>
                <p className="text-gray-600">
                  Nossa equipe está sempre pronta para tornar sua estadia ainda melhor.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold mb-3 text-primary-600">
                  Localização Privilegiada
                </h3>
                <p className="text-gray-600">
                  Próximo aos principais pontos turísticos e com fácil acesso.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Localização */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
              Nossa Localização
            </h2>
            <div className="bg-gray-100 rounded-lg overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.197576294456!2d-46.633331!3d-23.55052!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDMzJzAxLjkiUyA0NsKwMzcnNTkuOSJX!5e0!3m2!1spt-BR!2sbr!4v1234567890"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full"
              />
            </div>
            <div className="mt-6 text-center">
              <p className="text-lg text-gray-700">
                <strong>Endereço:</strong> Rua das Flores, 123 - Centro
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}




