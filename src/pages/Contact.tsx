import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Clock, Send, MessageCircle } from 'lucide-react';
import Button from '../components/shared/Button';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

export default function Contact() {
  return (
    <div className="pt-20 pb-32">
      <section className="py-24 bg-surface-container">
        <div className="max-w-[1280px] mx-auto px-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="px-3 py-1 bg-indigo-100 text-primary text-[10px] font-bold rounded-full mb-6 inline-block tracking-wider uppercase">Contactanos</span>
            <h1 className="text-5xl font-bold tracking-tight text-secondary mb-6">Estamos aquí para escucharte</h1>
            <p className="text-xl text-on-surface-variant leading-relaxed font-medium">
              ¿Tiene alguna duda o desea programar una visita? Nuestro equipo está listo para brindarle toda la información que necesite.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-[1280px] mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Contact Info Bento */}
            <div className="md:col-span-5 grid grid-cols-1 gap-5">
              <motion.div {...fadeInUp} className="bento-card p-8 flex items-center gap-6 group hover:bg-indigo-50">
                <div className="w-14 h-14 bg-indigo-50 group-hover:bg-primary rounded-2xl flex items-center justify-center transition-colors">
                  <Phone className="w-6 h-6 text-primary group-hover:text-white" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-on-surface-variant uppercase tracking-widest mb-1">Llámanos</h4>
                  <p className="text-xl font-bold text-secondary">+34 900 123 456</p>
                </div>
              </motion.div>

              <motion.div {...fadeInUp} transition={{ delay: 0.1 }} className="bento-card p-8 flex items-center gap-6 group hover:bg-emerald-50">
                <div className="w-14 h-14 bg-emerald-50 group-hover:bg-emerald-600 rounded-2xl flex items-center justify-center transition-colors">
                  <Mail className="w-6 h-6 text-emerald-600 group-hover:text-white" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-on-surface-variant uppercase tracking-widest mb-1">Email</h4>
                  <p className="text-xl font-bold text-secondary">hola@puredental.com</p>
                </div>
              </motion.div>

              <motion.div {...fadeInUp} transition={{ delay: 0.2 }} className="bento-card p-8 flex items-start gap-6">
                <div className="w-14 h-14 bg-rose-50 rounded-2xl flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-rose-500" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-on-surface-variant uppercase tracking-widest mb-1">Ubicación</h4>
                  <p className="text-lg font-bold text-secondary leading-tight">Calle de la Innovación 42, Planta 4<br />28001 Madrid, España</p>
                </div>
              </motion.div>

              <motion.div {...fadeInUp} transition={{ delay: 0.3 }} className="bento-card-dark p-8 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Clock className="w-8 h-8 text-indigo-300" />
                  <div>
                    <h4 className="text-xs font-bold text-indigo-300 uppercase tracking-widest mb-1">Horario</h4>
                    <p className="text-base font-bold text-white">Lun - Vie: 09:00 - 20:00</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-white/60 font-bold uppercase tracking-widest mb-1">Sábados</p>
                  <p className="text-sm font-bold text-white">09:00 - 14:00</p>
                </div>
              </motion.div>
            </div>

            {/* Contact Form */}
            <motion.div 
                {...fadeInUp} 
                transition={{ delay: 0.4 }}
                className="md:col-span-7 bento-card p-12 bg-white"
            >
              <h3 className="text-2xl font-bold text-secondary mb-8">Envíanos un mensaje</h3>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-on-surface-variant tracking-wider">Nombre Completo</label>
                    <input 
                      type="text" 
                      className="w-full bg-surface-container py-3.5 px-5 rounded-2xl border-2 border-transparent focus:border-primary focus:bg-white outline-none transition-all font-medium"
                      placeholder="Ej. Juan Pérez"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-on-surface-variant tracking-wider">Correo Electrónico</label>
                    <input 
                      type="email" 
                      className="w-full bg-surface-container py-3.5 px-5 rounded-2xl border-2 border-transparent focus:border-primary focus:bg-white outline-none transition-all font-medium"
                      placeholder="juan@correo.com"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-on-surface-variant tracking-wider">Asunto</label>
                  <select className="w-full bg-surface-container py-3.5 px-5 rounded-2xl border-2 border-transparent focus:border-primary focus:bg-white outline-none transition-all font-medium cursor-pointer">
                    <option>Consulta General</option>
                    <option>Presupuesto</option>
                    <option>Sugerencia</option>
                    <option>Otro</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-on-surface-variant tracking-wider">Mensaje</label>
                  <textarea 
                    rows={4}
                    className="w-full bg-surface-container py-3.5 px-5 rounded-2xl border-2 border-transparent focus:border-primary focus:bg-white outline-none transition-all font-medium resize-none"
                    placeholder="Escriba aquí su mensaje..."
                  ></textarea>
                </div>
                <Button className="w-full py-4 rounded-2xl flex items-center justify-center gap-3 group">
                   Enviar Mensaje <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Social / WhatsApp Banner */}
      <section className="bg-emerald-600 mx-8 rounded-[3rem] py-16 px-8 relative overflow-hidden group">
        <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="flex items-center gap-8">
            <div className="w-20 h-20 bg-white/20 rounded-[2rem] flex items-center justify-center backdrop-blur-md">
              <MessageCircle className="w-10 h-10 text-white" />
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 tracking-tight">Atención Directa vía WhatsApp</h3>
              <p className="text-emerald-100 font-medium">Resolución rápida de dudas y agendamiento exprés.</p>
            </div>
          </div>
          <button className="px-10 py-5 bg-white text-emerald-600 font-bold rounded-2xl hover:scale-105 transition-transform shadow-xl">
             Chatear ahora
          </button>
        </div>
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-white/10 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-1000"></div>
      </section>
    </div>
  );
}
