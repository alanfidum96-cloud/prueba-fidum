
import React from 'react';

const Benefits: React.FC = () => {
  const benefits = [
    {
      title: 'Seguimiento 24/7',
      text: 'Plataforma tecnológica para rastrear su mercancía en tiempo real desde cualquier dispositivo.',
      icon: '📱'
    },
    {
      title: 'Costos Optimizados',
      text: 'Análisis estratégico para reducir gastos logísticos sin comprometer la calidad del servicio.',
      icon: '💰'
    },
    {
      title: 'Seguridad Garantizada',
      text: 'Protocolos estrictos y seguros de carga de primer nivel para su total tranquilidad.',
      icon: '🛡️'
    },
    {
      title: 'Red Global',
      text: 'Alianzas en los 5 continentes que aseguran operatividad local con visión global.',
      icon: '🌐'
    }
  ];

  return (
    <div className="py-24 overflow-hidden relative">
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 space-y-8">
            <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm">¿Por qué Fidum?</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-blue-900 font-bebas tracking-wide">EL SOCIO ESTRATÉGICO QUE TU CARGA MERECE</h3>
            <p className="text-slate-600 text-lg leading-relaxed">
              En Fidum Logística entendemos que no son solo cajas o contenedores; son los sueños y el esfuerzo de tu empresa. Por eso, humanizamos la logística mediante tecnología y atención personalizada.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-8">
              {benefits.map((benefit, idx) => (
                <div key={idx} className="space-y-3">
                  <div className="text-3xl">{benefit.icon}</div>
                  <h4 className="text-xl font-bold text-blue-900">{benefit.title}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">{benefit.text}</p>
                </div>
              ))}
            </div>

            <button className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-200">
              AGENDA UNA CONSULTA GRATUITA
            </button>
          </div>

          <div className="lg:w-1/2 relative">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
              <img src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=800" alt="Warehouse logistics" className="w-full h-auto" />
            </div>
            {/* Decorative boxes */}
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-blue-600 rounded-3xl z-0 hidden sm:block"></div>
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-yellow-400 rounded-full z-0 blur-xl opacity-30"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Benefits;
