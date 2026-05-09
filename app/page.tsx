// SITE CATÁLOGO PROFISSIONAL - URBAN STORE
// Desenvolvido em Next.js + Tailwind CSS
// Responsivo para smartphone e desktop
// Integração com WhatsApp
// Estrutura fácil para adicionar produtos
// Ideal para catálogo premium de moda masculina

export default function UrbanStoreCatalog() {
  const products = [
    {
      id: 1,
      name: 'Camisa Peruana Premium',
      price: 'R$ 49,99',
      image: 'https://images.unsplash.com/photo-1516826957135-700dedea698c?q=80&w=1200&auto=format&fit=crop',
      category: 'Camisas'
    },
    {
      id: 2,
      name: 'Polo Urban Black',
      price: 'R$ 89,99',
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200&auto=format&fit=crop',
      category: 'Polos'
    },
    {
      id: 3,
      name: 'Short Casual Urban',
      price: 'R$ 79,99',
      image: 'https://images.unsplash.com/photo-1506629905607-d9b1c1b0c7f0?q=80&w=1200&auto=format&fit=crop',
      category: 'Shorts'
    },
    {
      id: 4,
      name: 'Calça Slim Masculina',
      price: 'R$ 129,99',
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop',
      category: 'Calças'
    }
  ]

  const whatsappLink = 'https://wa.me/5583999999999?text=Olá,%20vim%20pelo%20site%20da%20Urban%20Store!'

  return (
    <div className="bg-black text-white min-h-screen font-sans">
      {/* HEADER */}
      <header className="fixed top-0 left-0 w-full z-50 bg-black/90 backdrop-blur border-b border-zinc-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-black tracking-[4px]">URBAN STORE</h1>
            <p className="text-xs text-zinc-400 tracking-[3px] uppercase">Moda Masculina</p>
          </div>

          <nav className="hidden md:flex gap-8 text-sm uppercase tracking-widest">
            <a href="#inicio" className="hover:text-zinc-300 transition">Início</a>
            <a href="#catalogo" className="hover:text-zinc-300 transition">Catálogo</a>
            <a href="#sobre" className="hover:text-zinc-300 transition">Sobre</a>
            <a href="#contato" className="hover:text-zinc-300 transition">Contato</a>
          </nav>

          <a
            href={whatsappLink}
            target="_blank"
            className="bg-white text-black px-5 py-2 rounded-full text-sm font-semibold hover:scale-105 transition"
          >
            WhatsApp
          </a>
        </div>
      </header>

      {/* HERO */}
      <section
        id="inicio"
        className="h-screen flex items-center justify-center text-center relative overflow-hidden"
      >
        <img
          src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1800&auto=format&fit=crop"
          alt="Moda Masculina"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />

        <div className="relative z-10 px-6 max-w-4xl">
          <p className="uppercase tracking-[6px] text-zinc-300 mb-4 text-sm">
            Estilo • Presença • Identidade
          </p>

          <h2 className="text-5xl md:text-7xl font-black leading-tight mb-6">
            MODA MASCULINA
            <br />
            COM PERSONALIDADE
          </h2>

          <p className="text-zinc-300 max-w-2xl mx-auto text-lg mb-10">
            A Urban Store entrega peças modernas para homens que valorizam presença,
            confiança e estilo no dia a dia.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#catalogo"
              className="bg-white text-black px-8 py-4 rounded-full font-bold hover:scale-105 transition"
            >
              Ver Catálogo
            </a>

            <a
              href={whatsappLink}
              target="_blank"
              className="border border-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-black transition"
            >
              Comprar no WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-20 border-y border-zinc-800 bg-zinc-950">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-6">
          <div className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800">
            <h3 className="text-xl font-bold mb-4">Entrega Rápida</h3>
            <p className="text-zinc-400">
              Atendimento rápido via WhatsApp e envio ágil para seus clientes.
            </p>
          </div>

          <div className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800">
            <h3 className="text-xl font-bold mb-4">Moda Premium</h3>
            <p className="text-zinc-400">
              Peças modernas com estilo urbano e acabamento de qualidade.
            </p>
          </div>

          <div className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800">
            <h3 className="text-xl font-bold mb-4">Atendimento Humanizado</h3>
            <p className="text-zinc-400">
              Conexão direta com o cliente através do WhatsApp da loja.
            </p>
          </div>
        </div>
      </section>

      {/* CATALOG */}
      <section id="catalogo" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6">
          <div>
            <p className="uppercase tracking-[5px] text-zinc-400 text-sm mb-2">
              Catálogo Urban
            </p>
            <h2 className="text-4xl md:text-5xl font-black">
              PEÇAS EM DESTAQUE
            </h2>
          </div>

          <a
            href={whatsappLink}
            target="_blank"
            className="border border-zinc-700 px-6 py-3 rounded-full hover:bg-white hover:text-black transition"
          >
            Solicitar Atendimento
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 hover:-translate-y-2 transition duration-300"
            >
              <div className="overflow-hidden h-[380px]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-110 transition duration-500"
                />
              </div>

              <div className="p-6">
                <p className="text-zinc-400 text-sm uppercase tracking-widest mb-2">
                  {product.category}
                </p>

                <h3 className="text-xl font-bold mb-3">{product.name}</h3>

                <div className="flex items-center justify-between mb-5">
                  <span className="text-2xl font-black">{product.price}</span>
                </div>

                <a
                  href={`https://wa.me/5583999999999?text=Olá,%20tenho%20interesse%20na%20peça:%20${product.name}`}
                  target="_blank"
                  className="block w-full text-center bg-white text-black py-3 rounded-2xl font-bold hover:scale-105 transition"
                >
                  Comprar no WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="sobre" className="py-24 bg-zinc-950 border-y border-zinc-800">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 items-center px-6">
          <div>
            <img
              src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200&auto=format&fit=crop"
              alt="Urban Store"
              className="rounded-3xl object-cover h-full"
            />
          </div>

          <div>
            <p className="uppercase tracking-[5px] text-zinc-400 text-sm mb-4">
              Sobre a Marca
            </p>

            <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight">
              MAIS QUE ROUPAS.
              <br />
              UM ESTILO DE VIDA.
            </h2>

            <p className="text-zinc-300 text-lg leading-relaxed mb-6">
              A Urban Store nasceu para homens que valorizam presença, estilo e autenticidade.
              Nosso foco é entregar peças modernas que elevem a imagem masculina com elegância e atitude.
            </p>

            <p className="text-zinc-500 leading-relaxed mb-10">
              Trabalhamos com peças selecionadas, tendências urbanas e um atendimento próximo ao cliente,
              conectando moda masculina com lifestyle.
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              className="bg-white text-black px-8 py-4 rounded-full font-bold hover:scale-105 transition inline-block"
            >
              Falar com a Loja
            </a>
          </div>
        </div>
      </section>

      {/* INSTAGRAM */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="uppercase tracking-[5px] text-zinc-400 text-sm mb-3">
            Instagram
          </p>

          <h2 className="text-4xl md:text-5xl font-black mb-5">
            ACOMPANHE A URBAN
          </h2>

          <p className="text-zinc-400 max-w-2xl mx-auto">
            Poste seus looks, acompanhe novidades e veja os lançamentos da loja.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1,2,3,4].map((item) => (
            <div key={item} className="overflow-hidden rounded-3xl h-[250px] md:h-[350px]">
              <img
                src={`https://picsum.photos/500/700?random=${item}`}
                alt="Instagram Urban"
                className="w-full h-full object-cover hover:scale-110 transition duration-500"
              />
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contato" className="py-24 bg-white text-black">
        <div className="max-w-5xl mx-auto text-center px-6">
          <p className="uppercase tracking-[5px] text-zinc-500 text-sm mb-4">
            Atendimento
          </p>

          <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
            VAMOS ELEVAR
            <br />
            SEU ESTILO?
          </h2>

          <p className="text-zinc-600 text-lg max-w-2xl mx-auto mb-10">
            Entre em contato pelo WhatsApp da loja e receba atendimento rápido,
            suporte personalizado e acesso às novidades da Urban Store.
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            className="bg-black text-white px-10 py-5 rounded-full font-bold text-lg hover:scale-105 transition inline-block"
          >
            Chamar no WhatsApp
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-zinc-800 py-8 text-center text-zinc-500 text-sm">
        © 2026 Urban Store — Todos os direitos reservados.
      </footer>
    </div>
  )
}
