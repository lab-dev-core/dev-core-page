import { Code2, Mail, MessageCircle } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 py-12 px-6">
      <div className="max-w-[1100px] mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Code2 className="w-7 h-7 text-blue-400" />
              <span className="text-xl font-bold text-white">DevCore</span>
            </div>
            <p className="text-sm leading-relaxed">
              Desenvolvimento profissional de software sob medida para transformar suas ideias em realidade.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Contato</h3>
            <div className="space-y-3">
              <a
                href="mailto:gvitordasilva@gmail.com"
                className="flex items-center gap-2 text-sm hover:text-blue-400 transition"
              >
                <Mail className="w-4 h-4" />
                gvitordasilva@gmail.com
              </a>
              <a
                href="https://wa.me/5511999999999?text=Olá,%20gostaria%20de%20solicitar%20um%20orçamento"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm hover:text-green-400 transition"
              >
                <MessageCircle className="w-4 h-4" />
                +55 (47) 98863-2053
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Informações</h3>
            <div className="space-y-2">
              <a href="#" className="block text-sm hover:text-blue-400 transition">
                Política de Privacidade
              </a>
              <a href="#" className="block text-sm hover:text-blue-400 transition">
                Termos de Uso
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 text-center text-sm">
          <p>&copy; {currentYear} DevCore. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
