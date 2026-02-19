
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=2070&auto=format&fit=crop" 
          alt="Logistics background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-900/60 to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <div className="text-white space-y-8 max-w-2xl">
          <div className="inline-block px-4 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 backdrop-blur-sm">
            <span className="text-blue-200 text-xs font-bold uppercase tracking-widest">Líderes en Logística Internacional</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold leading-tight font-bebas tracking-wide">
            MOVEMOS TU <span className="text-blue-400">NEGOCIO</span> AL SIGUIENTE NIVEL
          </h1>
          
          <p className="text-xl text-slate-100 leading-relaxed font-light">
            Estrategias logísticas inteligentes para transporte marítimo, terrestre y aéreo. 
            Seguridad, puntualidad y eficiencia global a un solo clic.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#contacto" 
              className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-xl text-lg font-bold transition-all shadow-xl hover:shadow-blue-500/30 text-center"
            >
              Comenzar Cotización
            </a>
            <a 
              href="#servicios" 
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-xl text-lg font-bold transition-all text-center"
            >
              Ver Soluciones
            </a>
          </div>

          <div className="flex items-center space-x-6 pt-4 text-sm text-slate-300">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <img key={i} className="w-10 h-10 rounded-full border-2 border-blue-900" src={`https://picsum.photos/100/100?random=${i}`} alt="Client" />
              ))}
            </div>
            <p>+500 empresas confían en nosotros mensualmente</p>
          </div>
        </div>

        {/* Hero Card / Lead Magnet */}
        <div className="hidden lg:block">
          <div className="bg-white/95 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/50 space-y-6">
            <h3 className="text-2xl font-bold text-blue-900">¿Tienes un envío urgente?</h3>
            <p className="text-slate-600">Completa el formulario y recibe una asesoría logística gratuita en menos de 15 minutos.</p>
            
            <div className="space-y-4">
              <input type="text" placeholder="Origen" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
              <input type="text" placeholder="Destino" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
              <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all bg-white">
                <option>Tipo de Carga</option>
                <option>Contenedor Completo (FCL)</option>
                <option>Carga Suelta (LCL)</option>
                <option>Aéreo</option>
                <option>Terrestre</option>
              </select>
              <button className="w-full bg-blue-700 text-white py-4 rounded-xl font-bold hover:bg-blue-800 transition-colors">
                RECIBIR PROPUESTA
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
