import { motion } from 'motion/react';
import { CheckCircle2, ArrowRight, Award, Sparkles, Activity, Stethoscope, ShieldCheck } from 'lucide-react';
import Button from '../components/shared/Button';
import { Link } from 'react-router-dom';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[640px] w-full overflow-hidden flex items-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAyrdBMRt94DaMty0peQ59hbUgUyt16GrAeHRtxjwbgJXvpVqXc3ndoa4yRKgJOiIARjxh_BKPsUpJ9SU6RRoX2igSE6Sqtzi1xgwj4_f2aZRE1Cfa6sldEGmo0yMRYRHreGgZimXh2NFJuu85mkdN7zX1G-ldrG13YoztOWfgvzolt51OnB4F6XPkS5DECclGFTNAkM1Wv7nr7suTWmiLjur9nBDwOSK5G3xMsg7YpbhfugXoJ6nzAZxCd5NxsEgtSY7NtU9tJhQ8k"
            alt="Healthy bright smile"
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 hero-gradient"></div>
        </div>
        
        <div className="relative z-10 max-w-[1280px] mx-auto px-8 w-full">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 bg-secondary-container px-4 py-1.5 rounded-full text-on-secondary-container mb-6 shadow-sm">
              <CheckCircle2 className="w-4 h-4" />
              <span className="font-bold text-xs uppercase tracking-wider">Cuidado Dental de Precisión</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-primary mb-6 leading-tight">
              Tu sonrisa, <br />
              <span className="text-secondary">nuestra prioridad</span>
            </h1>
            
            <p className="text-xl text-on-surface-variant mb-10 max-w-lg leading-relaxed">
              Experimente la excelencia en odontología cosmética y preventiva con tecnología de vanguardia y un equipo dedicado a su bienestar.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link to="/booking">
                <Button variant="secondary" size="lg">
                  Reservar cita ahora
                </Button>
              </Link>
              <Link to="/services">
                <Button variant="outline" size="lg" className="bg-white">
                  Nuestros Servicios
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-32">
        <div className="max-w-[1280px] mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="md:col-span-5 relative"
            >
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBOl_73Q7JSt1pBLpmFazNXqsCQ7ePzAO5NlQnjONyrVqPwMEJbeskadWxvEEoZuiCGui16JHGbaPOSBNdPGvCUNI9WNRv0u1VaoD9_jgNPB6rYpbSllx8k9eoFn5fatS4FUKBJnkSx8qm5-frGPCHwlAZD7xSwF7Vo9rwdbIDaFqBgazpfvVTwGiC26f3rFzTQ_STSI2WNy4rEbi2p3Ol2e_3XVqjY_RC__dp6FdZMM8jduZS7b_Vo3fNIj2ddN-9-eCH9raOiCLyR"
                  alt="Modern dental clinic"
                  className="w-full aspect-[4/5] object-cover hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="absolute -bottom-8 -right-8 bg-primary p-8 rounded-3xl text-white shadow-2xl max-w-[220px] overflow-hidden"
              >
                <div className="text-4xl font-bold mb-2 relative z-10">15+</div>
                <div className="text-sm font-bold opacity-90 leading-snug relative z-10">Años de excelencia en cuidado dental profesional</div>
                <div className="absolute -right-6 -bottom-6 w-20 h-20 bg-white/10 rounded-full blur-xl"></div>
              </motion.div>
            </motion.div>
            
            <div className="md:col-span-7">
              <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-bold rounded-full mb-6 block w-fit tracking-wider uppercase">SOBRE NOSOTROS</span>
              <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-8 leading-tight tracking-tight">
                Comprometidos con el cuidado profesional y la precisión clínica
              </h2>
              <p className="text-lg text-on-surface-variant mb-10 leading-relaxed font-medium">
                En PureDental Precision Care, no solo tratamos dientes; cuidamos personas. Nuestra clínica ha sido diseñada para ofrecer un ambiente relajante que rompe con la ansiedad tradicional del dentista. Combinamos años de experiencia clínica con los últimos avances en tecnología dental digital.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="bento-card p-6 flex gap-4 items-start border-slate-100 hover:bg-slate-50">
                  <div className="bg-indigo-50 p-3 rounded-xl text-primary shrink-0">
                    <Activity className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1 text-secondary tracking-tight">Alta Tecnología</h4>
                    <p className="text-xs text-on-surface-variant leading-relaxed font-semibold">Equipos de diagnóstico digital de última generación.</p>
                  </div>
                </div>
                <div className="bento-card p-6 flex gap-4 items-start border-slate-100 hover:bg-slate-50">
                  <div className="bg-rose-50 p-3 rounded-xl text-rose-500 shrink-0">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1 text-secondary tracking-tight">Certificación</h4>
                    <p className="text-xs text-on-surface-variant leading-relaxed font-semibold">Un equipo de expertos en diversas áreas dentales.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Services Section */}
      <section className="py-32">
        <div className="max-w-[1280px] mx-auto px-8">
          <div className="flex justify-between items-end mb-16">
            <div>
              <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full mb-4 block w-fit">ESPECIALIDADES</span>
              <h2 className="text-4xl font-bold tracking-tight text-secondary">Nuestros Servicios Premium</h2>
            </div>
            <Link to="/services" className="text-primary font-bold flex items-center gap-2 hover:translate-x-1 transition-transform group">
              Ver todos <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-5 md:h-[650px]">
            <motion.div 
              {...fadeInUp}
              className="md:col-span-2 md:row-span-2 bento-card p-10 flex flex-col"
            >
              <div className="mb-8">
                <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center mb-6">
                  <Sparkles className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-3xl font-bold mb-4">Odontología Estética</h3>
                <p className="text-on-surface-variant mb-6 text-lg tracking-tight">Transformamos sonrisas con carillas de porcelana, blanqueamiento láser y diseño de sonrisa digital personalizado.</p>
              </div>
              <div className="mt-auto rounded-3xl overflow-hidden shadow-inner">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZiwXk_PQZnmfWU7vhDYlZaKItbU1rzkzk3_rPPnFBnqBmAD-6g-LaCxjYQqaz9OsouLLv7edoHWRC65Yp3cJ1Xu2KhjrPmWtFgzqUMxPQhuVQST_ZSukdbn0KSGvVRwNNac8XoHPQ8Ds8o9pVqudM4cFzgTErjyrug0oVHBlSR5yvJ4d9BiM2cCUFlFm5xDqsFH6mxKk1q9LQp3hU2bUEbibSA0cfvw_zO5trZxjlOomwEOTNIvMA8RZgTcMelpeoM94ZPmeVgl7o"
                  alt="Cosmetic dentistry"
                  className="w-full h-56 object-cover hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
            
            <motion.div 
              {...fadeInUp}
              className="md:col-span-2 bento-card-indigo p-8 flex items-center gap-8"
            >
              <div className="w-1/2 relative z-10">
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mb-4 backdrop-blur-md">
                  <Stethoscope className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">Ortodoncia Invisible</h3>
                <p className="text-primary-fixed text-sm">Alineación dental discreta con alineadores transparentes de última tecnología.</p>
              </div>
              <div className="w-1/2 h-full rounded-2xl overflow-hidden relative z-10">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCNimb8hRJh-OCUANnt5MXk5yfPZgQG0ktvgKO4uMXxPqcxbXu92ouF_F3KGLX5jzPP-vaut_bbupT6J4HAGlRkzwqW9yY1F8D4T2RFgiuDI6ZU3p4yOp1A8eQ431c6v0rnHP9dLf-yloLS2MaOHJEdkx1n_eoaZkd4JWq0dDn7uW5LCKpdgXiUxy1iz5m0bD0j3W3o44EZAtILtsmPTgF2Bg_s8-6IEdsR1lOJpPI3IVKcthewh-ptZnySzbA4qcMi45r4tdGemRyV"
                  alt="Invisalign"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
            </motion.div>
            
            <motion.div 
              {...fadeInUp}
              className="bento-card p-8 flex flex-col justify-center items-center text-center"
            >
              <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center mb-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-500" />
              </div>
              <h3 className="text-xl font-bold mb-1">98%</h3>
              <p className="text-on-surface-variant text-xs font-bold uppercase tracking-wider">Satisfacción</p>
            </motion.div>
            
            <motion.div 
              {...fadeInUp}
              className="bento-card-dark p-8 flex items-center gap-6"
            >
              <div className="flex-shrink-0 w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center">
                <ShieldCheck className="w-7 h-7 text-indigo-300" />
              </div>
              <div>
                <p className="text-[10px] text-indigo-300 font-bold uppercase tracking-widest mb-1">Atención Urgente</p>
                <h4 className="text-base font-bold leading-tight">Urgencias Disponibles 24/7</h4>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute right-0 top-0 w-1/3 h-full opacity-[0.03] pointer-events-none">
          <Activity className="w-[500px] h-[500px]" />
        </div>
        <div className="max-w-[1280px] mx-auto px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">¿Listo para transformar tu salud dental?</h2>
            <p className="text-on-primary-container text-lg mb-10 opacity-80 font-medium">
              Únete a los más de 5,000 pacientes que ya confían en PureDental para su cuidado bucal semanal y especializado. Agenda tu primera consulta hoy mismo.
            </p>
            <Link to="/booking">
              <Button variant="secondary" size="lg" className="px-12 py-5 rounded-full text-xl shadow-2xl">
                Reservar cita ahora
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
