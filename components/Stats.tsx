
import React from 'react';

const Stats: React.FC = () => {
  const stats = [
    { label: 'Años de Experiencia', value: '15+', icon: '🏆' },
    { label: 'Destinos Globales', value: '120+', icon: '🌎' },
    { label: 'Envíos Exitosos', value: '50k+', icon: '🚢' },
    { label: 'Clientes Satisfechos', value: '99%', icon: '⭐' },
  ];

  return (
    <div className="bg-white py-12 border-b border-slate-100">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center group">
              <div className="text-4xl mb-2 grayscale group-hover:grayscale-0 transition-all duration-300 transform group-hover:scale-110">
                {stat.icon}
              </div>
              <div className="text-3xl font-bold text-blue-900 font-bebas tracking-wider">{stat.value}</div>
              <div className="text-sm text-slate-500 uppercase tracking-tighter font-semibold">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Stats;
