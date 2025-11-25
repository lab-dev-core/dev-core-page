import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Quanto tempo leva para desenvolver um projeto?',
    answer: 'O prazo varia conforme a complexidade. Sites simples podem ficar prontos em 2-4 semanas, enquanto aplicativos complexos podem levar de 2 a 6 meses. Após analisar seu projeto, forneceremos um cronograma detalhado.'
  },
  {
    question: 'Como funciona o processo de orçamento?',
    answer: 'Após receber sua solicitação, analisamos os requisitos e retornamos em até 1 dia útil com uma proposta comercial detalhada, incluindo escopo, prazo e valores. Você pode tirar dúvidas antes de contratar.'
  },
  {
    question: 'Vocês oferecem suporte após a entrega?',
    answer: 'Sim! Todos os projetos incluem período de garantia. Também oferecemos planos de manutenção mensal para correções, atualizações e melhorias contínuas.'
  },
  {
    question: 'Quais tecnologias vocês utilizam?',
    answer: 'Trabalhamos com tecnologias modernas como Java, SpringBoot, React, Node.js, TypeScript, React Native, Python, e bancos de dados relacionais e não relacionais. Escolhemos a stack ideal para cada projeto.'
  },
  {
    question: 'É possível acompanhar o desenvolvimento?',
    answer: 'Absolutamente! Você terá acesso a reuniões semanais de alinhamento, ambiente de homologação para testes e comunicação direta com a equipe durante todo o projeto.'
  },
  {
    question: 'Vocês trabalham com projetos de qualquer tamanho?',
    answer: 'Sim, atendemos desde MVPs e landing pages até sistemas corporativos complexos. Nosso time se adapta ao porte e necessidades específicas de cada cliente.'
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-[800px] mx-auto">
        <h2 className="text-4xl font-bold text-slate-900 text-center mb-4">
          Perguntas Frequentes
        </h2>
        <p className="text-slate-600 text-center mb-12">
          Tire suas dúvidas sobre nossos serviços
        </p>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-slate-200 rounded-lg overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-slate-50 transition"
              >
                <span className="font-semibold text-slate-900 pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-slate-400 flex-shrink-0 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-5 pb-5 text-slate-600 leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
