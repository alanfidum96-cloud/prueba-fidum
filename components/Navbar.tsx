
import React from 'react';

interface NavbarProps {
  isScrolled: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ isScrolled }) => {
  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-effect shadow-md py-2' : 'bg-transparent py-4'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center">
          <a href="#" className="flex items-center">
            <img 
              src="https://fidum.mx/wp-content/uploads/2023/08/cropped-logo2.png" 
              alt="Fidum Logística" 
              className={`h-12 w-auto transition-all duration-300 ${isScrolled ? '' : 'logo-white'}`} 
            />
          </a>
        </div>

        <div className="hidden md:flex items-center space-x-8 text-sm font-semibold tracking-tight">
          {['Servicios', 'Beneficios', 'Experiencia', 'Contacto'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className={`transition-colors duration-300 ${isScrolled ? 'text-slate-700 hover:text-blue-600' : 'text-white/90 hover:text-white'}`}
            >
              {item}
            </a>
          ))}
          <a 
            href="#contacto"
            className={`px-6 py-2.5 rounded-full font-bold transition-all duration-300 transform hover:scale-105 active:scale-95 ${
              isScrolled 
                ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg' 
                : 'bg-white text-blue-900 hover:bg-slate-100'
            }`}
          >
            COTIZAR AHORA
          </a>
        </div>

        <button className="md:hidden text-2xl">
           <svg xmlns="http://www.w3.org/2000/svg" className={`h-8 w-8 ${isScrolled ? 'text-blue-900' : 'text-white'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
           </svg>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
