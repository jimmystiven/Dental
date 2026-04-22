import { motion } from 'motion/react';
import { SERVICES } from '../constants';
import * as Icons from 'lucide-react';
import Button from '../components/shared/Button';
import { Link } from 'react-router-dom';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

export default function Services() {
  return (
    <div className="pt-20 pb-32">
      {/* Hero Header */}
      <section className="bg-surface-container py-24 border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-3xl"
          >
            <span className="text-secondary font-bold uppercase tracking-widest text-xs mb-4 block">Nuestro Portafolio</span>
            <h1 className="text-5xl font-bold text-primary mb-6">Excelencia Clínica en Cada Tratamiento</h1>
            <p className="text-xl text-on-surface-variant leading-relaxed">
              Ofrecemos una gama completa de servicios dentales personalizados, utilizando las mejores técnicas y materiales disponibles en la odontología moderna.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="max-w-[1280px] mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => {
              const IconComponent = (Icons as any)[service.icon];
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative bento-card p-10 hover:-translate-y-2"
                >
                  {service.popular && (
                    <div className="absolute top-8 right-8 bg-indigo-50 text-primary text-[10px] font-bold uppercase px-3 py-1 rounded-full px-tracking-widest">
                      Popular
                    </div>
                  )}
                  
                  <div className="w-16 h-16 bg-surface-container rounded-2xl flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <IconComponent className="w-8 h-8" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-secondary mb-4">{service.name}</h3>
                  <p className="text-on-surface-variant mb-8 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <div className="flex items-center justify-between pt-8 border-t border-slate-100">
                    <div className="flex flex-col">
                      <span className="text-[10px] uppercase font-bold text-on-surface-variant tracking-wider">Duración</span>
                      <span className="text-sm font-semibold text-primary">{service.duration}</span>
                    </div>
                    <div className="flex flex-col text-right">
                      <span className="text-[10px] uppercase font-bold text-on-surface-variant tracking-wider">Desde</span>
                      <span className="text-xl font-bold text-secondary">${service.price}</span>
                    </div>
                  </div>
                  
                  <div className="mt-8 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Link to="/booking">
                      <Button variant="outline" className="w-full rounded-xl">
                        Reservar Servicio
                      </Button>
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Specialty Banner */}
      <section className="bg-primary mx-8 rounded-[3rem] py-20 px-8 relative overflow-hidden">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold text-white mb-6">Tecnología de Escaneo 3D ITero®</h2>
            <p className="text-white/80 text-lg mb-10 leading-relaxed font-medium">
              Diga adiós a las impresiones dentales incómodas. Con nuestro escáner intraoral 3D, capturamos una réplica digital exacta de sus dientes en minutos, asegurando un ajuste perfecto para coronas, carillas y Invisalign.
            </p>
            <ul className="space-y-4 mb-10">
              {['Ajuste 100% preciso', 'Simulación de resultados instantánea', 'Experiencia sin dolor ni náuseas'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-white">
                  <Icons.CheckCircle2 className="w-5 h-5 text-secondary" />
                  <span className="font-semibold">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative rounded-2xl overflow-hidden shadow-2xl skew-y-3 md:skew-y-0">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCNimb8hRJh-OCUANnt5MXk5yfPZgQG0ktvgKO4uMXxPqcxbXu92ouF_F3KGLX5jzPP-vaut_bbupT6J4HAGlRkzwqW9yY1F8D4T2RFgiuDI6ZU3p4yOp1A8eQ431c6v0rnHP9dLf-yloLS2MaOHJEdkx1n_eoaZkd4JWq0dDn7uW5LCKpdgXiUxy1iz5m0bD0j3W3o44EZAtILtsmPTgF2Bg_s8-6IEdsR1lOJpPI3IVKcthewh-ptZnySzbA4qcMi45r4tdGemRyV"
              alt="iTero Scan Technology"
              className="w-full aspect-video object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
