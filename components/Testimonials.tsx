
import React from 'react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: 'Carlos Mendoza',
      company: 'Industrial S.A.',
      text: 'Fidum ha sido fundamental para nuestra expansión a Europa. Su gestión aduanal es impecable.',
      image: 'https://picsum.photos/100/100?random=11'
    },
    {
      name: 'Elena Rodríguez',
      company: 'Logistix Corp',
      text: 'El rastreo en tiempo real nos ahorró miles de dólares en coordinación logística el año pasado.',
      image: 'https://picsum.photos/100/100?random=12'
    },
    {
      name: 'Ricardo Silva',
      company: 'Tech Import',
      text: 'Su equipo de atención al cliente siempre tiene una solución, sin importar la complejidad del envío.',
      image: 'https://picsum.photos/100/100?random=13'
    }
  ];

  return (
    <div className="py-24 container mx-auto px-6">
      <div className="text-center mb-16">
        <h3 className="text-4xl font-bold text-blue-900 font-bebas">LO QUE DICEN NUESTROS SOCIOS</h3>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        {testimonials.map((t, idx) => (
          <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow relative">
            <div className="text-blue-200 text-6xl absolute top-4 left-4 font-serif leading-none opacity-40">“</div>
            <p className="text-slate-600 mb-8 italic relative z-10 leading-relaxed">
              {t.text}
            </p>
            <div className="flex items-center space-x-4 border-t border-slate-50 pt-6">
              <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
              <div>
                <h5 className="font-bold text-blue-900">{t.name}</h5>
                <p className="text-xs text-slate-400 uppercase tracking-wider">{t.company}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-20 flex flex-wrap justify-center gap-12 opacity-40 grayscale filter hover:grayscale-0 transition-all duration-700">
        {[1, 2, 3, 4, 5].map(i => (
          <div key={i} className="text-2xl font-bebas text-slate-400">PARTNER LOGO {i}</div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
