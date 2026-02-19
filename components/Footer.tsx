
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <div className="flex items-center">
              <img 
                src="https://fidum.mx/wp-content/uploads/2023/08/cropped-logo2.png" 
                alt="Fidum Logística" 
                className="h-14 w-auto logo-white" 
              />
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Transformando la logística global mediante soluciones personalizadas, tecnología de punta y un equipo apasionado por el éxito de su negocio.
            </p>
            <div className="flex space-x-4">
              {['FB', 'LI', 'IG', 'TW'].map(s => (
                <a key={s} href="#" className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center hover:bg-blue-600 hover:border-blue-600 transition-colors text-xs font-bold">
                  {s}
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h5 className="font-bold mb-6 text-lg">Servicios</h5>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Transporte Marítimo</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Transporte Aéreo</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Transporte Terrestre</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Despacho Aduanal</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Seguros de Carga</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold mb-6 text-lg">Empresa</h5>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Sobre Nosotros</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Nuestra Red</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Casos de Éxito</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Blog Logístico</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Trabaja con Nosotros</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold mb-6 text-lg">Newsletter</h5>
            <p className="text-slate-400 text-sm mb-4">Recibe insights y tendencias logísticas directamente en tu correo.</p>
            <div className="flex flex-col space-y-3">
              <input type="email" placeholder="Tu correo electrónico" className="bg-slate-800 border-none rounded-xl px-4 py-3 text-sm focus:ring-1 focus:ring-blue-500" />
              <button className="bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-bold transition-colors">SUSCRIBIRME</button>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-10 flex flex-col md:flex-row justify-between items-center text-slate-500 text-xs gap-4">
          <p>© 2025 Fidum Logística. Todos los derechos reservados.</p>
          <div className="flex space-x-8">
            <a href="#" className="hover:text-white transition-colors">Aviso de Privacidad</a>
            <a href="#" className="hover:text-white transition-colors">Términos y Condiciones</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
