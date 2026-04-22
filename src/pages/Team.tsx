import { motion } from 'motion/react';
import { DOCTORS } from '../constants';
import { Star, Award, GraduationCap, Calendar, CheckCircle2 } from 'lucide-react';
import Button from '../components/shared/Button';
import { Link } from 'react-router-dom';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

export default function Team() {
  return (
    <div className="pt-20 pb-32">
      <section className="py-24 bg-surface-container">
        <div className="max-w-[1280px] mx-auto px-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="px-3 py-1 bg-indigo-100 text-primary text-[10px] font-bold rounded-full mb-6 inline-block tracking-wider uppercase">Nuestros Expertos</span>
            <h1 className="text-5xl font-bold tracking-tight text-secondary mb-6">Un equipo dedicado a su sonrisa</h1>
            <p className="text-xl text-on-surface-variant leading-relaxed font-medium">
              Contamos con especialistas certificados y apasionados por la innovación dental, enfocados en brindar resultados excepcionales y una experiencia humana.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-[1280px] mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {DOCTORS.map((doctor, i) => (
              <motion.div
                key={doctor.id}
                {...fadeInUp}
                transition={{ delay: i * 0.1 }}
                className="bento-card p-10 flex flex-col md:flex-row gap-10 items-center overflow-hidden group"
              >
                <div className="w-full md:w-1/3 aspect-square rounded-[2rem] overflow-hidden shadow-xl shrink-0">
                  <img 
                    src={doctor.image} 
                    alt={doctor.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <h2 className="text-3xl font-bold text-secondary tracking-tight">{doctor.name}</h2>
                    <CheckCircle2 className="w-6 h-6 text-primary fill-primary/10" />
                  </div>
                  <p className="text-primary font-bold text-lg mb-4">{doctor.specialty}</p>
                  
                  <div className="flex flex-wrap gap-4 mb-8">
                    <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100">
                        <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                        <span className="text-xs font-bold text-secondary">{doctor.rating}</span>
                        <span className="text-[10px] text-on-surface-variant font-medium">({doctor.reviews} reseñas)</span>
                    </div>
                    <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100">
                        <Award className="w-4 h-4 text-indigo-500" />
                        <span className="text-xs font-bold text-secondary uppercase tracking-wider">{doctor.experience}</span>
                    </div>
                  </div>

                  <div className="space-y-3 mb-10">
                    <div className="flex items-start gap-3">
                        <GraduationCap className="w-5 h-5 text-on-surface-variant mt-0.5" />
                        <p className="text-sm text-on-surface-variant leading-snug">Especialización en Odontología Digital Avanzada - NYU Dentistry.</p>
                    </div>
                    <div className="flex items-start gap-3">
                        <Calendar className="w-5 h-5 text-on-surface-variant mt-0.5" />
                        <p className="text-sm text-on-surface-variant leading-snug">Disponibilidad inmediata para cirugías cosméticas.</p>
                    </div>
                  </div>

                  <Link to="/booking">
                    <Button variant="secondary" className="w-full md:w-fit py-4 px-8 rounded-2xl">
                        Agendar cita con {doctor.name.split(' ')[1]}
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust section */}
      <section className="py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-8">
            <div className="bento-card-dark p-16 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-10">
                <div className="relative z-10 max-w-xl">
                    <h3 className="text-3xl font-bold text-white mb-6 tracking-tight">Certificaciones Internacionales</h3>
                    <p className="text-indigo-200 text-lg font-medium leading-relaxed">
                        Nuestro equipo participa anualmente en seminarios de la ADA (American Dental Association) y la SEPES para asegurar que su tratamiento siempre esté alineado con los estándares globales de excelencia.
                    </p>
                </div>
                <div className="relative z-10 flex gap-6 grayscale opacity-40">
                    {/* Placeholder logos */}
                    <div className="w-20 h-20 bg-white rounded-2xl"></div>
                    <div className="w-20 h-20 bg-white rounded-2xl"></div>
                    <div className="w-20 h-20 bg-white rounded-2xl"></div>
                </div>
                <div className="absolute -left-20 -top-20 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>
            </div>
        </div>
      </section>
    </div>
  );
}
