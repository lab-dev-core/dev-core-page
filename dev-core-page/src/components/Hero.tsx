import { MessageCircle } from 'lucide-react';
import { generateWhatsAppLink } from '../utils/whatsapp';

interface HeroProps {
  formData: {
    name: string;
    email: string;
    whatsapp: string;
    projectType: string;
    budget: string;
    deadline: string;
    description: string;
  };
}

export default function Hero({ formData }: HeroProps) {
  const handleWhatsAppClick = () => {
    const link = generateWhatsAppLink(formData);
    window.open(link, '_blank');
  };

  return (
    <section className="pt-20 pb-24 px-6">
      <div className="max-w-[1100px] mx-auto text-center">
        <div className="opacity-0 animate-fadeIn" style={{ animation: 'fadeIn 0.8s ease-out forwards' }}>
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
            Transforme sua ideia<br />em software
          </h1>
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
            Desenvolvimento profissional de sites, apps e APIs.
            Solicite um orçamento e receba resposta em até 1 dia útil.
          </p>
          <button
            onClick={handleWhatsAppClick}
            className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all hover:scale-105"
          >
            <MessageCircle className="w-5 h-5" />
            Falar no WhatsApp
          </button>
        </div>
      </div>
    </section>
  );
}
