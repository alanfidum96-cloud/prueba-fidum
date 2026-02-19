
import React from 'react';

const services = [
  {
    title: 'Transporte Marítimo',
    description: 'Soluciones integrales de FCL (Full Container Load) y LCL (Less than Container Load) conectando puertos mundiales.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4a2 2 0 012-2m16 0h-2M4 13H6m7 4h.01m-4 0h.01m4-4h.01m-4 0h.01" />
      </svg>
    ),
    image: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&q=80&w=400',
  },
  {
    title: 'Transporte Aéreo',
    description: 'La máxima velocidad para su carga crítica. Servicio puerta a puerta con seguimiento en tiempo real y seguridad garantizada.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
      </svg>
    ),
    image: 'https://images.unsplash.com/photo-1544016768-982d1554f0b9?auto=format&fit=crop&q=80&w=400',
  },
  {
    title: 'Transporte Terrestre',
    description: 'Red nacional e internacional de camiones para carga consolidada o completa con tecnología GPS avanzada.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    image: 'https://images.unsplash.com/photo-1519003722824-192d992331df?auto=format&fit=crop&q=80&w=400',
  },
  {
    title: 'Despacho Aduanal',
    description: 'Gestión experta de trámites y normativas para asegurar que su mercancía cruce fronteras sin contratiempos.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=400',
  }
];

const Services: React.FC = () => {
  return (
    <div className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm italic">Lo que hacemos mejor</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-blue-900 font-bebas">SOLUCIONES 360° PARA TU CADENA DE SUMINISTRO</h3>
          <p className="text-slate-600 text-lg">No solo transportamos carga; diseñamos el camino más eficiente para que tu negocio nunca se detenga.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <div key={idx} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100 flex flex-col h-full transform hover:-translate-y-2">
              <div className="relative h-48 overflow-hidden">
                <img src={service.image} alt={service.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-blue-900/20 group-hover:bg-transparent transition-colors"></div>
              </div>
              <div className="p-8 space-y-4 flex-grow">
                <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 mb-2 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                  {service.icon}
                </div>
                <h4 className="text-2xl font-bold text-blue-900">{service.title}</h4>
                <p className="text-slate-600 leading-relaxed text-sm">{service.description}</p>
              </div>
              <div className="px-8 pb-8">
                <button className="flex items-center text-blue-600 font-bold group/btn text-sm">
                  SABER MÁS 
                  <svg className="w-4 h-4 ml-2 transform group-hover/btn:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
