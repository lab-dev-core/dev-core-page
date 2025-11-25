import { Globe, Smartphone, Server, Boxes, Wrench, Lightbulb } from 'lucide-react';

const services = [
  {
    icon: Globe,
    title: 'Websites',
    description: 'Sites institucionais, landing pages e portais responsivos com design moderno.'
  },
  {
    icon: Smartphone,
    title: 'Apps Mobile',
    description: 'Aplicativos nativos e híbridos para iOS e Android com ótima experiência.'
  },
  {
    icon: Server,
    title: 'APIs & Backend',
    description: 'Desenvolvimento de APIs REST, integrações e arquitetura de backend escalável.'
  },
  {
    icon: Boxes,
    title: 'E-commerce',
    description: 'Lojas virtuais completas com pagamento, estoque e gestão integrada.'
  },
  {
    icon: Wrench,
    title: 'Manutenção',
    description: 'Suporte contínuo, correções, atualizações e melhorias para seu software.'
  },
  {
    icon: Lightbulb,
    title: 'Consultoria',
    description: 'Orientação técnica, auditoria de código e planejamento de projetos.'
  }
];

export default function Services() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-[1100px] mx-auto">
        <h2 className="text-4xl font-bold text-slate-900 text-center mb-4">
          Nossos Serviços
        </h2>
        <p className="text-slate-600 text-center mb-12 max-w-2xl mx-auto">
          Soluções completas para transformar suas ideias em realidade digital
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="p-6 border border-slate-200 rounded-xl hover:border-blue-300 hover:shadow-lg transition-all group"
            >
              <service.icon className="w-12 h-12 text-blue-600 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-semibold text-slate-900 mb-2">
                {service.title}
              </h3>
              <p className="text-slate-600">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
