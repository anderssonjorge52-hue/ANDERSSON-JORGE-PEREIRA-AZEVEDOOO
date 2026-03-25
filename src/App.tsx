/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  CheckCircle2, 
  Package, 
  Gift, 
  Palette, 
  Settings, 
  AlertCircle, 
  ShieldCheck, 
  ArrowRight,
  Star,
  Zap,
  Clock,
  Smartphone,
  Printer,
  XCircle,
  TrendingUp,
  Cake,
  ShoppingBag,
  Box,
  Tag
} from 'lucide-react';
import { motion } from 'motion/react';
import { ReactNode } from 'react';

const Feature = ({ children }: { children: ReactNode }) => (
  <div className="flex items-center gap-2 text-lg font-medium text-gray-700 font-serif">
    <CheckCircle2 className="text-green-500 flex-shrink-0" size={24} />
    <span>{children}</span>
  </div>
);

const SectionTitle = ({ children, light = false }: { children: ReactNode, light?: boolean }) => (
  <h2 className={`text-3xl md:text-5xl font-bold text-center mb-12 tracking-tight ${light ? 'text-white' : 'text-gray-900'}`}>
    {children}
  </h2>
);

const Card = ({ icon: Icon, title, description }: { icon: any, title: string, description?: string }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center"
  >
    <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mb-4 text-pink-600">
      <Icon size={24} />
    </div>
    <h3 className="text-xl font-bold text-gray-800 mb-2 tracking-tight">{title}</h3>
    {description && <p className="text-gray-600 text-sm font-serif">{description}</p>}
  </motion.div>
);

export default function App() {
  const scrollToOffer = () => {
    const element = document.getElementById('offer');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans selection:bg-pink-200">
      {/* Hero Section */}
      <header className="relative overflow-hidden bg-white pt-16 pb-24 md:pt-24 md:pb-32">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-64 h-64 bg-pink-400 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-400 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block py-1 px-4 rounded-full bg-pink-100 text-pink-600 text-sm font-bold uppercase tracking-wider mb-6">
                🚀 Oportunidade Única
              </span>
              <h1 className="text-4xl md:text-7xl font-black text-gray-900 leading-[1.1] mb-6 tracking-tight">
                +500 Moldes de Lembrancinhas e Templates de Festa para <span className="text-pink-600">Editar no Canva</span> e Imprimir em Casa
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 mb-10 leading-relaxed font-serif">
                Sacolinhas, caixinhas, topos de bolo, kit festa e muito mais — tudo pronto para você editar e usar em minutos.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-12 max-w-3xl mx-auto"
            >
              <div className="flex items-center justify-center gap-2 bg-white p-3 rounded-xl shadow-sm border border-gray-100">
                <Package className="text-pink-500" size={20} />
                <span className="font-bold text-gray-700 text-sm">+500 moldes</span>
              </div>
              <div className="flex items-center justify-center gap-2 bg-white p-3 rounded-xl shadow-sm border border-gray-100">
                <Palette className="text-purple-500" size={20} />
                <span className="font-bold text-gray-700 text-sm">Vários temas</span>
              </div>
              <div className="flex items-center justify-center gap-2 bg-white p-3 rounded-xl shadow-sm border border-gray-100">
                <Smartphone className="text-blue-500" size={20} />
                <span className="font-bold text-gray-700 text-sm">Edite no celular</span>
              </div>
              <div className="flex items-center justify-center gap-2 bg-white p-3 rounded-xl shadow-sm border border-gray-100">
                <Printer className="text-green-500" size={20} />
                <span className="font-bold text-gray-700 text-sm">Pronto p/ imprimir</span>
              </div>
            </motion.div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollToOffer}
              className="bg-pink-600 hover:bg-pink-700 text-white text-xl md:text-2xl font-black py-6 px-12 rounded-full shadow-xl shadow-pink-200 transition-all flex items-center gap-3 mx-auto uppercase"
            >
              <Zap fill="currentColor" />
              Quero Acesso Agora
            </motion.button>
          </div>
        </div>
      </header>

      {/* What's Inside Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <SectionTitle>O que você vai encontrar dentro</SectionTitle>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto text-lg font-serif">
            Você terá acesso a um verdadeiro acervo completo de personalizados, tudo organizado e fácil de encontrar.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            <Card icon={ShoppingBag} title="Sacolinhas" description="Personalizadas" />
            <Card icon={Box} title="Caixinhas" description="Para lembrancinhas" />
            <Card icon={Star} title="Pipoca" description="Sacolas de pipoca" />
            <Card icon={Cake} title="Topos de Bolo" description="Diversos modelos" />
            <Card icon={Gift} title="Kit Festa" description="Completo" />
            <Card icon={Tag} title="Tags" description="E muitos extras" />
          </div>
        </div>
      </section>

      {/* Themes Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
              <h2 className="text-4xl font-bold text-gray-900 mb-6 tracking-tight">Temas Inclusos</h2>
              <p className="text-xl text-gray-600 mb-8 font-serif">
                Crie personalizados para praticamente qualquer festa com temas que as crianças amam.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {['👸 Barbie', '🦸 Heróis', '🦇 Batman', '💙 Stitch', '⚽ Futebol', '🎈 E muitos outros'].map((theme, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl font-bold text-gray-700 font-serif">
                    {theme}
                  </div>
                ))}
              </div>
            </div>
            <div className="md:w-1/2 grid grid-cols-2 gap-4">
              <img src="https://picsum.photos/seed/party1/400/400" alt="Festa" className="rounded-2xl shadow-lg" referrerPolicy="no-referrer" />
              <img src="https://picsum.photos/seed/party2/400/400" alt="Lembrancinha" className="rounded-2xl shadow-lg mt-8" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 bg-pink-600 text-white">
        <div className="container mx-auto px-4">
          <SectionTitle light>Como Funciona</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Acesse', desc: 'Acesse os moldes no Canva' },
              { step: '02', title: 'Edite', desc: 'Edite nome, idade ou cores' },
              { step: '03', title: 'Imprima', desc: 'Imprima em casa ou gráfica' },
              { step: '04', title: 'Monte', desc: 'Recorte e monte sua festa' },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="text-5xl font-black opacity-30 mb-4">{item.step}</div>
                <h3 className="text-2xl font-bold mb-2 tracking-tight">{item.title}</h3>
                <p className="text-pink-100 font-serif">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-16 text-center">
            <p className="text-2xl font-bold italic font-serif">"Simples assim."</p>
          </div>
        </div>
      </section>

      {/* Objections & Opportunity */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div className="bg-red-50 p-8 rounded-3xl border border-red-100">
              <h3 className="text-2xl font-bold text-red-800 mb-6 flex items-center gap-2 tracking-tight">
                <XCircle /> Você NÃO precisa:
              </h3>
              <ul className="space-y-4 font-serif">
                <li className="flex items-center gap-3 text-lg text-red-700 font-medium">
                  <span className="text-2xl">❌</span> Saber design
                </li>
                <li className="flex items-center gap-3 text-lg text-red-700 font-medium">
                  <span className="text-2xl">❌</span> Usar programas difíceis
                </li>
                <li className="flex items-center gap-3 text-lg text-red-700 font-medium">
                  <span className="text-2xl">❌</span> Pagar alguém para criar
                </li>
              </ul>
            </div>

            <div className="bg-green-50 p-8 rounded-3xl border border-green-100">
              <h3 className="text-2xl font-bold text-green-800 mb-6 flex items-center gap-2 tracking-tight">
                <TrendingUp /> Com esse pack você pode:
              </h3>
              <ul className="space-y-4 font-serif">
                <li className="flex items-center gap-3 text-lg text-green-700 font-medium">
                  <span className="text-2xl">✔</span> Economizar na festa dos seus filhos
                </li>
                <li className="flex items-center gap-3 text-lg text-green-700 font-medium">
                  <span className="text-2xl">✔</span> Criar personalizados profissionais em casa
                </li>
                <li className="flex items-center gap-3 text-lg text-green-700 font-medium">
                  <span className="text-2xl">✔</span> Ou até começar a vender e gerar renda extra
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-16 text-center bg-gray-900 text-white p-12 rounded-3xl">
            <h3 className="text-3xl font-bold mb-4 tracking-tight">O Diferencial</h3>
            <p className="text-xl text-gray-300 font-serif">Tudo já está pronto. <span className="text-pink-400 font-bold underline">Você só edita.</span></p>
          </div>
        </div>
      </section>

      {/* Bonus Section */}
      <section className="py-20 bg-purple-50">
        <div className="container mx-auto px-4">
          <SectionTitle>🎁 Bônus Exclusivos</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border-t-4 border-purple-500">
              <Cake className="text-purple-500 mb-4" size={40} />
              <h4 className="text-xl font-bold mb-2 tracking-tight">+900 Topos de bolo</h4>
              <p className="text-gray-600 font-serif">Modelos prontos para qualquer ocasião.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border-t-4 border-purple-500">
              <Gift className="text-purple-500 mb-4" size={40} />
              <h4 className="text-xl font-bold mb-2 tracking-tight">Kit Festa Completo</h4>
              <p className="text-gray-600 font-serif">Tudo o que você precisa para uma festa inesquecível.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border-t-4 border-purple-500">
              <Tag className="text-purple-500 mb-4" size={40} />
              <h4 className="text-xl font-bold mb-2 tracking-tight">Cartão SUS Editável</h4>
              <p className="text-gray-600 font-serif">Moldes de cartão SUS prontos para personalizar.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pain Points */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="bg-gray-50 p-10 rounded-3xl border-2 border-dashed border-gray-200">
            <h3 className="text-2xl font-bold text-gray-800 mb-8 flex items-center gap-2 tracking-tight">
              <AlertCircle className="text-red-500" /> Sem esse material, você vai:
            </h3>
            <ul className="space-y-6 font-serif">
              <li className="flex items-start gap-4">
                <div className="bg-red-100 p-1 rounded-full text-red-600 mt-1">
                  <XCircle size={20} />
                </div>
                <p className="text-lg text-gray-700">Perder horas tentando criar do zero</p>
              </li>
              <li className="flex items-start gap-4">
                <div className="bg-red-100 p-1 rounded-full text-red-600 mt-1">
                  <XCircle size={20} />
                </div>
                <p className="text-lg text-gray-700">Não conseguir um resultado profissional</p>
              </li>
              <li className="flex items-start gap-4">
                <div className="bg-red-100 p-1 rounded-full text-red-600 mt-1">
                  <XCircle size={20} />
                </div>
                <p className="text-lg text-gray-700">Gastar caro com personalizados</p>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Offer Section */}
      <section id="offer" className="py-24 bg-gray-900 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-20">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-pink-500 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-500 rounded-full blur-[120px]"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-3xl md:text-6xl font-black mb-12 tracking-tight">Oferta Especial</h2>
          
          <div className="max-w-xl mx-auto bg-white text-gray-900 p-12 rounded-[40px] shadow-2xl relative">
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-pink-600 text-white py-2 px-6 rounded-full font-black text-sm uppercase tracking-widest">
              Acesso Imediato
            </div>

            <p className="text-2xl text-gray-400 line-through mb-2 font-serif italic">De R$ 97,00</p>
            <p className="text-xl font-bold text-gray-500 mb-4 tracking-tight">Por apenas:</p>
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="text-4xl font-bold tracking-tight">R$</span>
              <span className="text-8xl font-black text-pink-600 tracking-tighter">19,90</span>
            </div>
            <p className="text-lg font-bold text-gray-500 mb-10 font-serif">Pagamento único</p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-green-500 hover:bg-green-600 text-white text-2xl font-black py-6 rounded-2xl shadow-xl shadow-green-200 transition-all flex items-center justify-center gap-3 uppercase mb-6"
            >
              <ArrowRight /> QUERO ACESSO AGORA
            </motion.button>

            <div className="flex items-center justify-center gap-4 text-gray-500 font-serif">
              <ShieldCheck className="text-green-500" />
              <span className="font-medium">Compra 100% Segura</span>
            </div>
          </div>

          <div className="mt-16 flex flex-col md:flex-row items-center justify-center gap-12">
            <div className="flex items-center gap-4 text-left">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center">
                <ShieldCheck size={32} />
              </div>
              <div className="font-serif">
                <h4 className="text-xl font-bold font-sans tracking-tight">7 Dias de Garantia</h4>
                <p className="text-gray-400">Se não gostar, devolvemos seu dinheiro.</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-left">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center">
                <Clock size={32} />
              </div>
              <div className="font-serif">
                <h4 className="text-xl font-bold font-sans tracking-tight">Acesso Vitalício</h4>
                <p className="text-gray-400">O material é seu para sempre.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <SectionTitle>Decisão Inteligente</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 font-serif">
            <div className="p-8 rounded-2xl border border-gray-100 text-left">
              <p className="text-gray-500 mb-2">Você pode continuar:</p>
              <p className="text-xl font-bold text-red-600 flex items-center gap-2 font-sans tracking-tight">
                ❌ Gastando caro com personalizados
              </p>
            </div>
            <div className="p-8 rounded-2xl border border-pink-100 bg-pink-50 text-left">
              <p className="text-gray-500 mb-2">Ou começar hoje:</p>
              <p className="text-xl font-bold text-green-600 flex items-center gap-2 font-sans tracking-tight">
                ✅ Criando (e até vendendo) os seus próprios
              </p>
            </div>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToOffer}
            className="text-pink-600 font-black text-xl underline underline-offset-8 decoration-4"
          >
            Clique no botão e tenha acesso imediato
          </motion.button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-gray-50 border-t border-gray-200 font-serif">
        <div className="container mx-auto px-4 text-center text-gray-500 text-sm">
          <p>© 2026 Pack de Moldes para Festas. Todos os direitos reservados.</p>
          <p className="mt-2 italic">Este site não é afiliado ao Canva ou Facebook.</p>
        </div>
      </footer>
    </div>
  );
}
