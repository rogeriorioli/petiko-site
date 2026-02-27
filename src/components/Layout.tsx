import { motion } from 'motion/react';
import { ShoppingBag, Scissors, Truck, Heart, Star, Instagram, Phone, MapPin, Clock } from 'lucide-react';

export const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b-4 border-pet-black px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-pet-yellow rounded-full border-2 border-pet-black flex items-center justify-center">
            <Heart className="text-pet-black fill-pet-black" size={20} />
          </div>
          <span className="font-display font-bold text-2xl uppercase tracking-tighter">Petiko Agropet</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 font-display font-bold uppercase text-sm">
          <a href="#servicos" className="hover:text-pet-pink transition-colors">Serviços</a>
          <a href="#produtos" className="hover:text-pet-pink transition-colors">Produtos</a>
          <a href="#avaliacoes" className="hover:text-pet-pink transition-colors">Avaliações</a>
          <a href="#contato" className="brutal-btn bg-pet-yellow">Contato</a>
        </div>
      </div>
    </nav>
  );
};

export const Hero = () => {
  return (
    <section className="pt-32 pb-20 px-6 bg-pet-yellow overflow-hidden">
      <div className="max-w-7xl mx-auto grid md:grid-row-2 lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block bg-white brutal-border px-4 py-1 mb-6">
            <span className="font-display font-bold uppercase text-sm">📍 Ribeirão da Ilha, Floripa</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-bold leading-none mb-8 uppercase">
            Cuidado que seu <span className="text-pet-pink">Pet</span> merece.
          </h1>
          <p className="text-xl mb-10 max-w-lg font-medium">
            Banho, tosa, tele-entrega e os melhores produtos para o seu melhor amigo. Tudo em um só lugar com muito amor!
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="brutal-btn bg-pet-pink text-white text-lg">Agendar Banho</button>
            <button className="brutal-btn bg-white text-lg">Ver Produtos</button>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="brutal-border bg-white p-4 rotate-3">
            <img 
              src="https://picsum.photos/seed/petdog/800/600" 
              alt="Happy Dog" 
              className="w-full h-auto grayscale-0"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 brutal-border bg-pet-pink p-6 -rotate-6 hidden md:block">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {[1,2,3].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-pet-black bg-pet-yellow overflow-hidden">
                    <img src={`https://picsum.photos/seed/user${i}/100/100`} alt="User" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
              <div className="font-display font-bold text-sm leading-tight">
                +5.000 Pets<br/>Felizes
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export const Services = () => {
  const services = [
    { icon: <Scissors />, title: "Banho e Tosa", desc: "Equipe experiente e carinhosa para deixar seu pet cheiroso e lindo." },
    { icon: <Truck />, title: "Leva e Traz", desc: "Buscamos e levamos seu pet com segurança e conforto." },
    { icon: <ShoppingBag />, title: "Tele Entrega", desc: "Rações e acessórios entregues na porta da sua casa." },
    { icon: <Heart />, title: "Saúde & Cuidado", desc: "Vacinas, medicações e os melhores petiscos selecionados." },
  ];

  return (
    <section id="servicos" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-7xl font-bold uppercase mb-6">Nossos Serviços</h2>
            <p className="text-xl font-medium">Oferecemos uma linha completa de cuidados para garantir o bem-estar do seu animal de estimação.</p>
          </div>
          <div className="brutal-btn bg-pet-yellow whitespace-nowrap">Ver todos</div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((s, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="brutal-border p-8 bg-white flex flex-col gap-6"
            >
              <div className="w-16 h-16 bg-pet-pink border-2 border-pet-black flex items-center justify-center">
                {s.icon}
              </div>
              <h3 className="text-2xl font-bold uppercase">{s.title}</h3>
              <p className="font-medium text-zinc-600">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const FeaturedProducts = () => {
  const products = [
    { name: "Ração Premium", price: "R$ 89,90", img: "https://picsum.photos/seed/food/400/400" },
    { name: "Brinquedo Mordedor", price: "R$ 24,90", img: "https://picsum.photos/seed/toy/400/400" },
    { name: "Medalha de ID", price: "R$ 15,00", img: "https://picsum.photos/seed/medal/400/400" },
    { name: "Petisco Natural", price: "R$ 12,50", img: "https://picsum.photos/seed/treat/400/400" },
  ];

  return (
    <section id="produtos" className="py-24 px-6 bg-pet-yellow">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl md:text-7xl font-bold uppercase mb-16 text-center">Destaques da Loja</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((p, i) => (
            <motion.div 
              key={i}
              whileHover={{ rotate: i % 2 === 0 ? 2 : -2 }}
              className="brutal-border bg-white p-4 flex flex-col"
            >
              <div className="aspect-square mb-4 overflow-hidden border-2 border-pet-black">
                <img src={p.img} alt={p.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <h3 className="font-display font-bold uppercase text-lg mb-1">{p.name}</h3>
              <div className="flex justify-between items-center mt-auto">
                <span className="font-bold text-pet-pink">{p.price}</span>
                <button className="w-8 h-8 bg-pet-black text-white flex items-center justify-center border-2 border-pet-black hover:bg-pet-pink transition-colors">
                  +
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Testimonials = () => {
  const reviews = [
    { name: "L S", text: "Levei meus cachorros para banho e tosa, e eles foram super bem cuidados.", rating: 5 },
    { name: "Fernanda Ortiga", text: "Grande variedade de produtos!", rating: 5 },
    { name: "Andreza Pereira", text: "Equipe experiente, que demonstra amor pelos animais e transmite segurança.", rating: 5 },
  ];

  return (
    <section id="avaliacoes" className="py-24 px-6 bg-pet-pink">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white brutal-border px-4 py-2 mb-6">
            <Star className="fill-pet-yellow text-pet-yellow" size={20} />
            <span className="font-display font-bold">5.0 NO GOOGLE (23 AVALIAÇÕES)</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-bold uppercase text-white">Quem ama, confia</h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <div key={i} className="brutal-border bg-white p-8 relative">
              <div className="flex gap-1 mb-4">
                {[...Array(r.rating)].map((_, i) => <Star key={i} size={16} className="fill-pet-yellow text-pet-yellow" />)}
              </div>
              <p className="text-lg font-medium mb-6 italic">"{r.text}"</p>
              <div className="font-display font-bold uppercase">{r.name}</div>
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-pet-yellow border-2 border-pet-black flex items-center justify-center rotate-12">
                <Heart size={24} className="fill-pet-black" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Contact = () => {
  return (
    <section id="contato" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-5xl md:text-7xl font-bold uppercase mb-12">Fale Conosco</h2>
          
          <div className="space-y-8">
            <div className="flex gap-6 items-start">
              <div className="w-12 h-12 bg-pet-yellow border-2 border-pet-black flex items-center justify-center shrink-0">
                <MapPin />
              </div>
              <div>
                <h4 className="font-display font-bold uppercase text-xl mb-1">Endereço</h4>
                <p className="text-lg font-medium">Rod. Baldicero Filomeno, 4398 - Ribeirão da Ilha, Florianópolis - SC, 88064-001</p>
              </div>
            </div>
            
            <div className="flex gap-6 items-start">
              <div className="w-12 h-12 bg-pet-pink border-2 border-pet-black flex items-center justify-center shrink-0">
                <Phone />
              </div>
              <div>
                <h4 className="font-display font-bold uppercase text-xl mb-1">Telefone</h4>
                <p className="text-lg font-medium">(48) 99207-6001</p>
              </div>
            </div>
            
            <div className="flex gap-6 items-start">
              <div className="w-12 h-12 bg-pet-black text-white border-2 border-pet-black flex items-center justify-center shrink-0">
                <Clock />
              </div>
              <div>
                <h4 className="font-display font-bold uppercase text-xl mb-1">Horário</h4>
                <p className="text-lg font-medium">Aberto · Fecha 19:00</p>
              </div>
            </div>
          </div>
          
          <div className="mt-12 flex gap-4">
            <a href="https://instagram.com" className="brutal-btn bg-white flex items-center gap-2">
              <Instagram size={20} /> Instagram
            </a>
            <a href="https://wa.me/5548992076001" className="brutal-btn bg-pet-yellow flex items-center gap-2">
              WhatsApp
            </a>
          </div>
        </div>
        
        <div className="brutal-border bg-pet-yellow p-8 md:p-12">
          <h3 className="text-3xl font-bold uppercase mb-8">Envie uma mensagem</h3>
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block font-display font-bold uppercase text-sm mb-2">Nome do Pet & Dono</label>
              <input type="text" className="w-full brutal-border bg-white p-4 outline-none focus:ring-2 ring-pet-pink" placeholder="Ex: Totó e Maria" />
            </div>
            <div>
              <label className="block font-display font-bold uppercase text-sm mb-2">Assunto</label>
              <select className="w-full brutal-border bg-white p-4 outline-none focus:ring-2 ring-pet-pink">
                <option>Banho e Tosa</option>
                <option>Tele-entrega</option>
                <option>Dúvida Geral</option>
              </select>
            </div>
            <div>
              <label className="block font-display font-bold uppercase text-sm mb-2">Mensagem</label>
              <textarea className="w-full brutal-border bg-white p-4 h-32 outline-none focus:ring-2 ring-pet-pink" placeholder="Como podemos ajudar?"></textarea>
            </div>
            <button className="w-full brutal-btn bg-pet-black text-white py-4 text-xl">Enviar Agora</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export const FloatingWhatsApp = () => {
  return (
    <motion.a 
      href="https://wa.me/5548992076001"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-[#25D366] border-4 border-pet-black shadow-[4px_4px_0px_0px_rgba(24,24,27,1)] flex items-center justify-center text-white hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
    >
      <Phone size={32} />
    </motion.a>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-pet-black text-white py-12 px-6 border-t-4 border-pet-black">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-pet-yellow rounded-full border-2 border-white flex items-center justify-center">
            <Heart className="text-pet-black fill-pet-black" size={16} />
          </div>
          <span className="font-display font-bold text-xl uppercase tracking-tighter">Petiko Agropet</span>
        </div>
        
        <div className="text-zinc-400 text-sm font-medium">
          © {new Date().getFullYear()} Petiko Agropet. Todos os direitos reservados.
        </div>
        
        <div className="flex gap-6">
          <Instagram className="hover:text-pet-pink cursor-pointer transition-colors" />
          <Phone className="hover:text-pet-pink cursor-pointer transition-colors" />
        </div>
      </div>
    </footer>
  );
};
