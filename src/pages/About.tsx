import { motion } from 'motion/react';
import { Award, Target, Users, Landmark, Heart, CheckCircle2 } from 'lucide-react';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

export default function About() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-white overflow-hidden relative border-b border-slate-100">
        <div className="max-w-[1280px] mx-auto px-8 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="px-3 py-1 bg-indigo-50 text-primary text-[10px] font-bold rounded-full mb-6 block w-fit tracking-wider uppercase">Nuestra Historia</span>
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-secondary mb-8 leading-[1.1]">
              Redefiniendo el cuidado <span className="text-primary italic">dental</span>
            </h1>
            <p className="text-xl text-on-surface-variant leading-relaxed font-medium mb-10">
              PureDental nació de una visión sencilla: combinar la precisión de la tecnología avanzada con la calidez del toque humano para crear una experiencia dental incomparable.
            </p>
            <div className="flex gap-10">
                <div>
                    <div className="text-3xl font-bold text-secondary">2008</div>
                    <div className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Fundación</div>
                </div>
                <div>
                    <div className="text-3xl font-bold text-secondary">15k+</div>
                    <div className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Pacientes</div>
                </div>
                <div>
                    <div className="text-3xl font-bold text-secondary">12</div>
                    <div className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Premios</div>
                </div>
            </div>
          </motion.div>
          
          <div className="relative">
            <div className="relative z-10 bento-card p-4 bg-white rotate-3 shadow-2xl scale-110">
                <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBOl_73Q7JSt1pBLpmFazNXqsCQ7ePzAO5NlQnjONyrVqPwMEJbeskadWxvEEoZuiCGui16JHGbaPOSBNdPGvCUNI9WNRv0u1VaoD9_jgNPB6rYpbSllx8k9eoFn5fatS4FUKBJnkSx8qm5-frGPCHwlAZD7xSwF7Vo9rwdbIDaFqBgazpfvVTwGiC26f3rFzTQ_STSI2WNy4rEbi2p3Ol2e_3XVqjY_RC__dp6FdZMM8jduZS7b_Vo3fNIj2ddN-9-eCH9raOiCLyR" 
                    className="rounded-2xl w-full h-[500px] object-cover" 
                    alt="Clinic staff" 
                    referrerPolicy="no-referrer"
                />
            </div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full blur-[80px] -z-0"></div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-32">
        <div className="max-w-[1280px] mx-auto px-8">
            <div className="text-center max-w-2xl mx-auto mb-20">
                <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-6 tracking-tight">Nuestros Pilares Fundamentales</h2>
                <p className="text-on-surface-variant font-medium">Guiamos nuestro trabajo diario bajo principios de ética, innovación y bienestar integral del paciente.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                    { icon: Target, title: 'Precisión', desc: 'Utilizamos tecnología digital para diagnósticos exactos y tratamientos milimétricos.', color: 'bg-indigo-50 text-primary' },
                    { icon: Heart, title: 'Bienestar', desc: 'Diseñamos cada espacio y proceso para reducir el estrés y asegurar su comodidad.', color: 'bg-rose-50 text-rose-500' },
                    { icon: Users, title: 'Conexión', desc: 'Construimos relaciones duraderas con nuestros pacientes basadas en la confianza y transparencia.', color: 'bg-emerald-50 text-emerald-600' }
                ].map((val, i) => (
                    <motion.div 
                        key={val.title}
                        {...fadeInUp}
                        transition={{ delay: i * 0.1 }}
                        className="bento-card p-10 flex flex-col items-center text-center group hover:bg-slate-50"
                    >
                        <div className={`w-16 h-16 ${val.color} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform`}>
                            <val.icon className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold text-secondary mb-4">{val.title}</h3>
                        <p className="text-on-surface-variant font-medium text-sm leading-relaxed">{val.desc}</p>
                    </motion.div>
                ))}
            </div>
        </div>
      </section>

      {/* Mission / Vision Bento */}
      <section className="py-32 bg-surface-container">
        <div className="max-w-[1280px] mx-auto px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bento-card p-12 bg-primary text-white relative overflow-hidden group">
                    <div className="relative z-10">
                        <Landmark className="w-12 h-12 mb-8 opacity-40" />
                        <h3 className="text-3xl font-bold mb-6 tracking-tight">Nuestra Misión</h3>
                        <p className="text-lg opacity-80 font-medium leading-relaxed">
                            Proveer servicios odontológicos de la más alta calidad técnica y humana, facilitando el acceso a tecnologías de vanguardia que transformen la vida de nuestros pacientes a través de su salud bucal.
                        </p>
                    </div>
                    <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-white/5 rounded-full blur-3xl group-hover:bg-white/10 transition-all duration-700"></div>
                </div>
                
                <div className="bento-card p-12 bg-white flex flex-col justify-between">
                    <div>
                        <h3 className="text-3xl font-bold text-secondary mb-6 tracking-tight">Nuestra Visión</h3>
                        <p className="text-lg text-on-surface-variant font-medium leading-relaxed mb-8">
                            Ser el referente líder en odontología digital y cosmética de la región, destacando por la innovación constante y el enfoque centrado en la experiencia del paciente.
                        </p>
                    </div>
                    <div className="space-y-4">
                        {['Liderazgo Tecnológico', 'Excelencia en Servicio', 'Garantía de Resultados'].map(text => (
                            <div key={text} className="flex items-center gap-3 text-secondary font-bold">
                                <CheckCircle2 className="w-5 h-5 text-secondary" />
                                <span>{text}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
      </section>
    </div>
  );
}
