
import React, { useState } from 'react';

const ContactForm: React.FC = () => {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setTimeout(() => setStatus('success'), 1500);
  };

  return (
    <div className="bg-blue-900 py-24">
      <div className="container mx-auto px-6">
        <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          
          <div className="lg:w-1/2 p-12 lg:p-20 bg-slate-50 flex flex-col justify-center space-y-8">
            <h3 className="text-4xl font-bold text-blue-900 font-bebas">¿LISTO PARA OPTIMIZAR TUS ENVÍOS?</h3>
            <p className="text-slate-600 text-lg leading-relaxed">
              Nuestro equipo de expertos está listo para diseñar una solución logística a tu medida. 
              Garantizamos respuesta en menos de 24 horas hábiles.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                </div>
                <div>
                  <h6 className="font-bold text-blue-900">Llámanos</h6>
                  <p className="text-slate-500">+52 (55) 1234 5678</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 00-2 2z"/></svg>
                </div>
                <div>
                  <h6 className="font-bold text-blue-900">Email</h6>
                  <p className="text-slate-500">contacto@fidum.mx</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 p-12 lg:p-20">
            {status === 'success' ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-20">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-4xl">✓</div>
                <h4 className="text-3xl font-bold text-blue-900 font-bebas">¡MENSAJE ENVIADO!</h4>
                <p className="text-slate-600">Un experto se pondrá en contacto contigo muy pronto.</p>
                <button onClick={() => setStatus('idle')} className="text-blue-600 font-bold hover:underline">Enviar otro mensaje</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Nombre</label>
                    <input required type="text" className="w-full px-4 py-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Empresa</label>
                    <input required type="text" className="w-full px-4 py-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Email Corporativo</label>
                  <input required type="email" className="w-full px-4 py-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Mensaje / Requerimiento</label>
                  <textarea rows={4} className="w-full px-4 py-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none resize-none"></textarea>
                </div>
                <button 
                  disabled={status === 'loading'}
                  className={`w-full py-5 rounded-2xl font-bold text-lg shadow-xl transition-all ${status === 'loading' ? 'bg-slate-300' : 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-200 hover:scale-[1.02]'}`}
                >
                  {status === 'loading' ? 'ENVIANDO...' : 'SOLICITAR COTIZACIÓN'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
