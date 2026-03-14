import { motion } from 'motion/react';
import React, { useEffect, useState } from 'react';
import { ShoppingBag, Scissors, Truck, Heart, Star, Instagram, Phone, MapPin, Clock, Stethoscope, Bath, Dog, Cat, Play, Copy, Menu, X } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import logoRounded from '../assets/logo_rounded.png';

const mapIcon = L.divIcon({
  className: 'bg-transparent border-none',
  html: `
    <div style="position: relative; display: flex; flex-direction: column; align-items: center; filter: drop-shadow(4px 4px 0px rgba(24,24,27,1)); cursor: pointer;">
      <div style="background-color: #FEF9C3; border: 3px solid #181818; border-radius: 50%; width: 48px; height: 48px; display: flex; align-items: center; justify-content: center; z-index: 2;">
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#E81E57" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10 5.172C10 3.782 8.423 2.679 6.5 3c-2.823.47-4.113 6.006-4 7 .08.703 1.725 1.722 3.656 1 1.261-.472 1.96-1.45 2.344-2.5"/><path d="M14.267 5.172c0-1.39 1.577-2.493 3.5-2.172 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5"/><path d="M8 14v.5"/><path d="M16 14v.5"/><path d="M11.25 16.25h1.5L12 17l-.75-.75Z"/><path d="M4.42 11.247A13.152 13.152 0 0 0 4 14.556C4 18.728 7.582 21 12 21s8-2.272 8-6.444c0-1.061-.162-2.2-.493-3.309m-9.243-6.082A8.801 8.801 0 0 1 12 5c.78 0 1.5.108 2.161.306"/></svg>
      </div>
      <div style="width: 0; height: 0; border-left: 10px solid transparent; border-right: 10px solid transparent; border-top: 14px solid #181818; margin-top: -2px; z-index: 1;"></div>
    </div>
  `,
  iconSize: [48, 62],
  iconAnchor: [24, 62],
  popupAnchor: [0, -62]
});

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b-4 border-pet-black px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center min-h-[40px]">
        {/* Lado Esquerdo - Logo */}
        <div className="flex items-center relative">
          <div className="absolute top-1/2 -translate-y-10 md:-translate-y-12 left-0 w-20 md:w-36 z-60 drop-shadow-[4px_4px_0_rgba(24,24,27,1)] hover:scale-105 transition-transform">
            <img src={logoRounded} alt="Petiko Agropet Logo" className="w-full h-auto border-4 border-pet-black rounded-full bg-pet-yellow" />
          </div>
        </div>
        
        {/* Mobile Menu Button */}
        <button 
          className="md:hidden flex items-center justify-center brutal-border bg-pet-yellow p-2 z-60"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 font-display font-bold uppercase text-sm">
          <a href="#servicos" className="hover:text-pet-pink transition-colors">Serviços</a>
          <a href="#produtos" className="hover:text-pet-pink transition-colors">Produtos</a>
          <a href="#avaliacoes" className="hover:text-pet-pink transition-colors">Avaliações</a>
          <a href="#contato" className="brutal-btn bg-pet-yellow">Contato</a>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-white border-b-4 border-pet-black flex flex-col items-center gap-6 py-8 font-display font-bold uppercase text-lg shadow-xl md:hidden z-40"
        >
          <a href="#servicos" onClick={() => setIsMenuOpen(false)} className="hover:text-pet-pink transition-colors">Serviços</a>
          <a href="#produtos" onClick={() => setIsMenuOpen(false)} className="hover:text-pet-pink transition-colors">Produtos</a>
          <a href="#avaliacoes" onClick={() => setIsMenuOpen(false)} className="hover:text-pet-pink transition-colors">Avaliações</a>
          <a href="#contato" onClick={() => setIsMenuOpen(false)} className="brutal-btn bg-pet-yellow mt-2">Contato</a>
        </motion.div>
      )}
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
            <a href="#contato" className="brutal-btn bg-pet-pink text-white text-lg inline-block">Agendar Banho</a>
            <a href="#servicos" className="brutal-btn bg-white text-lg inline-block">Ver Serviços</a>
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
              src="/happy_dog_bath_v2.png" 
              alt="Happy Dog Bath with Logo" 
              className="w-full h-auto grayscale-0"
            />
          </div>
        
        </motion.div>
      </div>
    </section>
  );
};

export const Services = () => {
  const services = [
    { icon: <Bath className="text-white" size={36} />, title: "Banho e Tosa", bg: "bg-pet-orange", desc: "Equipe experiente e carinhosa para deixar seu pet cheiroso e lindo." },
    { icon: <Stethoscope className="text-white" size={36} />, title: "Saúde & Cuidado", bg: "bg-pet-pink", desc: "Vacinas, medicações e clínica veterinária completa." },
    { icon: <div className="flex"><Dog className="text-white -mr-1" size={36} /><Cat className="text-white mt-3" size={28} /></div>, title: "Estética Animal", bg: "bg-pet-teal", desc: "Estética, tosa na tesoura e muito amor pelos animais." },
    { icon: <ShoppingBag className="text-white" size={36} />, title: "PetShop Completo", bg: "bg-pet-blue", desc: "Rações, petiscos, brinquedos e medalhas para seu pet." },
  ];

  return (
    <section id="servicos" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-7xl font-bold uppercase mb-6 text-pet-blue">Nossos Serviços</h2>
            <p className="text-xl font-medium">Oferecemos uma linha completa de cuidados para garantir o bem-estar do seu animal de estimação.</p>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((s, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="brutal-border p-8 bg-white flex flex-col gap-6"
            >
              <div className={`w-20 h-20 ${s.bg} rounded-2xl flex items-center justify-center border-2 border-pet-black`}>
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
    { name: "As Melhores Rações", desc: "Super Premium e Específicas", img: "/cat_racoes.png", link: "Gostaria de saber sobre as opções e marcas de Rações disponíveis" },
    { name: "Farmácia Veterinária", desc: "Medicamentos e Suplementos", img: "/cat_farmacia.png", link: "Gostaria de saber a disponibilidade de um medicamento na farmácia" },
    { name: "Acessórios e Guias", desc: "Coleiras, roupinhas e camas", img: "/cat_acessorios.png", link: "Gostaria de ver as opções de acessórios, caminhas e coleiras disponíveis" },
    { name: "Brinquedos e Petiscos", desc: "Diversão e recompensa", img: "/cat_brinquedos.png", link: "Gostaria de ver opções de brinquedos e petiscos para meu pet" },
  ];

  return (
    <section id="produtos" className="py-24 px-6 bg-pet-yellow">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-bold uppercase mb-4">O Melhor Para Seu Pet</h2>
          <p className="text-xl font-medium max-w-2xl mx-auto">Trabalhamos com as marcas mais conceituadas do mercado para garantir a saúde e alegria do seu melhor amigo.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((p, i) => (
            <motion.div 
              key={i}
              whileHover={{ rotate: i % 2 === 0 ? 2 : -2 }}
              className="brutal-border bg-white p-4 flex flex-col"
            >
              <div className="aspect-square mb-4 overflow-hidden border-2 border-pet-black relative group">
                <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
              </div>
              <h3 className="font-display font-bold uppercase text-xl mb-1">{p.name}</h3>
              <p className="font-medium text-zinc-600 mb-4">{p.desc}</p>
              
              <a 
                href={`https://wa.me/5548992076001?text=${encodeURIComponent(p.link)}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="mt-auto flex justify-between items-center brutal-border bg-pet-yellow hover:bg-pet-pink hover:text-white transition-colors p-2 cursor-pointer group"
              >
                <span className="font-bold font-display uppercase text-sm ml-2">Consultar Opções</span>
                <div className="w-8 h-8 bg-pet-black text-white flex items-center justify-center border-2 border-pet-black group-hover:bg-white group-hover:text-pet-black transition-colors">
                  <Play size={14} className="ml-1" />
                </div>
              </a>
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

export const InstagramFeed = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // Carrega o script oficial do Instagram apenas uma vez
    if (!document.getElementById('instagram-embed-script')) {
      const script = document.createElement('script');
      script.id = 'instagram-embed-script';
      script.src = '//www.instagram.com/embed.js';
      script.async = true;
      document.body.appendChild(script);
      
      script.onload = () => {
        if ((window as any).instgrm) {
          (window as any).instgrm.Embeds.process();
        }
      };
    } else {
      setTimeout(() => {
        if ((window as any).instgrm) {
          (window as any).instgrm.Embeds.process();
        }
      }, 500);
    }

    const checkInstagramLoad = setInterval(() => {
      const iframe = document.querySelector('.instagram-media-rendered');
      if (iframe && iframe.clientHeight > 0) {
        setLoaded(true);
        clearInterval(checkInstagramLoad);
      }
    }, 500);

    const fallbackTimeout = setTimeout(() => {
      setLoaded(true);
      clearInterval(checkInstagramLoad);
    }, 5000);

    return () => {
      clearInterval(checkInstagramLoad);
      clearTimeout(fallbackTimeout);
    };
  }, []);

  return (
    <section className="py-24 px-6 bg-pet-yellow border-y-4 border-pet-black overflow-hidden flex flex-col items-center justify-center">
      <div className="max-w-7xl mx-auto w-full text-center mb-12">
        <h2 className="text-5xl md:text-7xl font-bold uppercase mb-6 text-pet-blue">Siga Nosso Instagram</h2>
      </div>
      
      <div className="w-full max-w-[960px] mx-auto min-h-[500px] relative flex justify-center items-center">
        {!loaded && (
          <div className="absolute inset-0 flex items-center justify-center z-10">
            <div className="w-12 h-12 border-4 border-pet-pink border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}
        <div className={`w-full transition-opacity duration-1000 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
          <blockquote 
            className="instagram-media brutal-border" 
            data-instgrm-permalink="https://www.instagram.com/petikoagropet/"
            data-instgrm-version="14"
            style={{
              background: '#FFF',
              border: '0',
              margin: '0 auto',
              maxWidth: '100%',
              minWidth: '320px',
              padding: '0',
              width: '100%'
            }}
          >
            <div style={{ padding: '16px' }}>
              <a href="https://www.instagram.com/petikoagropet/" style={{ background: '#FFFFFF', lineHeight: 0, padding: 0, textAlign: 'center', textDecoration: 'none', width: '100%' }} target="_blank" rel="noopener noreferrer">
                <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
                  <div style={{ backgroundColor: '#F4F4F4', borderRadius: '50%', flexGrow: 0, height: '40px', marginRight: '14px', width: '40px' }}></div>
                  <div style={{ display: 'flex', flexDirection: 'column', flexGrow: 1, justifyContent: 'center' }}>
                    <div style={{ backgroundColor: '#F4F4F4', borderRadius: '4px', height: '14px', marginBottom: '6px', width: '100px' }}></div>
                    <div style={{ backgroundColor: '#F4F4F4', borderRadius: '4px', height: '14px', width: '60px' }}></div>
                  </div>
                </div>
              </a>
            </div>
          </blockquote>
        </div>
      </div>
    </section>
  );
};

export const Contact = () => {
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('Banho e Tosa');
  const [message, setMessage] = useState('');

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      alert("Por favor, preencha pelo menos seu nome e a mensagem antes de enviar.");
      return;
    }
    const phoneNumber = "5548992076001";
    const textMsg = `🐾 *Petiko Agropet - Contato do Site*\n\n*Nome/Pet:* ${name}\n*Assunto:* ${subject}\n*Mensagem:* ${message}`;
    const encodedUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(textMsg)}`;
    window.open(encodedUrl, '_blank');
  };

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
                <h4 className="font-display font-bold uppercase text-xl mb-1 text-pet-pink">Endereço</h4>
                <p className="text-lg font-medium">Rod. Baldicero Filomeno, 4350 - sala 5</p>
                <p className="text-lg font-medium">Ribeirão da Ilha, Florianópolis - SC</p>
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
                <p className="text-lg font-medium">SEG - SEX 10:00 - 19:00 - SAB 09:00 - 13:00</p>
              </div>
            </div>
          </div>
          
          <div className="mt-12">
            <div className="brutal-border bg-white p-2 mb-4 relative z-0">
              <div className="h-64 w-full relative z-0">
                <MapContainer center={[-27.6985538, -48.5483079]} zoom={17} scrollWheelZoom={false} className="h-full w-full outline-none z-0">
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  <Marker position={[-27.6985538, -48.5483079]} icon={mapIcon}>
                    <Popup>
                      Petiko Agropet
                    </Popup>
                  </Marker>
                </MapContainer>
              </div>
            </div>
            
            <a href="https://www.google.com/maps/dir/?api=1&destination=-27.6985538,-48.5483079" target="_blank" rel="noopener noreferrer" className="brutal-btn bg-pet-blue text-white w-full flex items-center justify-center gap-2 mb-8 hover:bg-pet-teal!">
              <MapPin size={24} /> COMO CHEGAR
            </a>
            
            <div className="flex flex-wrap gap-4">
              <a href="https://www.instagram.com/petikoagropet/" target="_blank" rel="noopener noreferrer" className="brutal-btn bg-white flex items-center gap-2 flex-1 justify-center min-w-[150px]">
                <Instagram size={20} /> Instagram
              </a>
              <a href="https://wa.me/5548992076001" className="brutal-btn bg-pet-teal text-white flex items-center gap-2 flex-1 justify-center min-w-[150px]">
                WhatsApp
              </a>
            </div>
          </div>
        </div>
        
        <div className="brutal-border bg-pet-yellow p-8 md:p-12">
          <h3 className="text-3xl font-bold uppercase mb-8">Envie uma mensagem</h3>
          <form className="space-y-6" onSubmit={handleWhatsAppSubmit}>
            <div>
              <label className="block font-display font-bold uppercase text-sm mb-2">Nome do Pet & Dono</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full brutal-border bg-white p-4 outline-none focus:ring-2 ring-pet-pink" 
                placeholder="Ex: Totó e Maria" 
                required
              />
            </div>
            <div>
              <label className="block font-display font-bold uppercase text-sm mb-2">Assunto</label>
              <select 
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full brutal-border bg-white p-4 outline-none focus:ring-2 ring-pet-pink"
              >
                <option>Banho e Tosa</option>
                <option>Tele-entrega</option>
                <option>Dúvida Geral</option>
              </select>
            </div>
            <div>
              <label className="block font-display font-bold uppercase text-sm mb-2">Mensagem</label>
              <textarea 
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full brutal-border bg-white p-4 h-32 outline-none focus:ring-2 ring-pet-pink" 
                placeholder="Como podemos ajudar?"
                required
              ></textarea>
            </div>
            <button type="submit" className="w-full brutal-btn bg-pet-black text-white py-4 text-xl">Enviar Agora</button>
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
        
        <div className="text-zinc-400 text-sm font-medium">
          © {new Date().getFullYear()} Petiko Agropet. Todos os direitos reservados.
        </div>
        
        <div className="flex gap-6">
          <a href="https://www.instagram.com/petikoagropet/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <Instagram className="hover:text-pet-pink cursor-pointer transition-colors" />
          </a>
          <Phone className="hover:text-pet-pink cursor-pointer transition-colors" />
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-end gap-1 -mb-1">
          <p class="mt-2 flex gap-2 items-center">
            <svg width="22" height="19" viewBox="0 0 22 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1.95337 3.74561H19.5128L18.1778 6.98061H3.15327L1.95337 3.74561Z" fill="#33DFC0" fill-opacity="0.84"></path>
                <path d="M0.161219 2.29391C-0.368674 1.22225 0.472352 0 1.73974 0H19.597C20.8962 0 21.7358 1.27859 21.1435 2.35493C20.8463 2.89518 20.2491 3.23501 19.597 3.23501H1.73974C1.06133 3.23501 0.444914 2.86751 0.161219 2.29391Z" fill="#26A28B" fill-opacity="0.84"></path>
                <path d="M3.59961 7.4917H17.8667L16.7818 11.0672H4.57452L3.59961 7.4917Z" fill="#26A28B" fill-opacity="0.84"></path>
                <path d="M8.35522 15.4941H13.1109L11.383 18.8994H10.0249L8.35522 15.4941Z" fill="#26A28B" fill-opacity="0.84"></path>
                <path d="M5.42871 11.5781H16.2205L15.3999 14.9834H6.16621L5.42871 11.5781Z" fill="#3CCFB5"></path>
            </svg>
            <a href="https://convertesites.com.br?utm_source=petikoagropet&utm_medium=referral&utm_campaign=petikoagropet" target="_blank" class="text-white">convertesites.com.br</a>
        </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
