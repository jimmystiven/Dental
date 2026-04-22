import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES, DOCTORS } from '../constants';
import * as Icons from 'lucide-react';
import Button from '../components/shared/Button';
import { useNavigate } from 'react-router-dom';

type Step = 'service' | 'doctor' | 'datetime' | 'details' | 'success';

export default function Booking() {
  const [step, setStep] = useState<Step>('service');
  const [formData, setFormData] = useState({
    service: '',
    doctor: '',
    date: '',
    time: '',
    name: '',
    email: '',
    phone: '',
  });
  const navigate = useNavigate();

  const handleNext = (nextStep: Step) => setStep(nextStep);
  const handlePrev = (prevStep: Step) => setStep(prevStep);

  const stepsInfo = [
    { id: 'service', label: 'Servicio', icon: Icons.ClipboardList },
    { id: 'doctor', label: 'Especialista', icon: Icons.UserCircle },
    { id: 'datetime', label: 'Horario', icon: Icons.Calendar },
    { id: 'details', label: 'Datos', icon: Icons.FileText },
  ];

  return (
    <div className="pt-20 min-h-screen bg-surface-container-lowest">
      <div className="max-w-4xl mx-auto px-8 py-20">
        {step !== 'success' && (
          <div className="mb-16">
            <h1 className="text-3xl font-bold text-primary mb-12 text-center">Reserva tu Cita</h1>
            <div className="flex justify-between items-center relative">
              <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 z-0" />
              {stepsInfo.map((s, i) => {
                const Icon = s.icon;
                const isCompleted = stepsInfo.findIndex(item => item.id === step) >= i;
                const isActive = step === s.id;
                
                return (
                  <div key={s.id} className="relative z-10 flex flex-col items-center gap-2">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isActive ? 'bg-primary text-white scale-110 shadow-lg' : 
                      isCompleted ? 'bg-secondary text-white' : 'bg-white text-slate-300 border-2 border-slate-100'
                    }`}>
                      {isCompleted && !isActive ? <Icons.Check className="w-6 h-6" /> : <Icon className="w-6 h-6" />}
                    </div>
                    <span className={`text-[10px] uppercase font-bold tracking-widest ${isActive ? 'text-primary' : 'text-slate-400'}`}>
                      {s.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="bg-white rounded-3xl p-12 border border-slate-100 shadow-sm relative overflow-hidden">
          <AnimatePresence mode="wait">
            {step === 'service' && (
              <motion.div
                key="service"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <h2 className="text-2xl font-bold tracking-tight text-secondary">¿Qué servicio necesitas?</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {SERVICES.map((service) => {
                    const Icon = (Icons as any)[service.icon];
                    const isSelected = formData.service === service.id;
                    return (
                      <button
                        key={service.id}
                        onClick={() => {
                          setFormData({ ...formData, service: service.id });
                          handleNext('doctor');
                        }}
                        className={`flex items-start gap-5 p-6 rounded-2xl border-2 transition-all text-left ${
                          isSelected ? 'border-primary bg-indigo-50' : 'border-slate-50 hover:border-indigo-100 hover:bg-slate-50'
                        }`}
                      >
                        <div className={`p-4 rounded-xl ${isSelected ? 'bg-primary text-white' : 'bg-surface-container text-primary'}`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="font-bold text-secondary mb-1 tracking-tight">{service.name}</p>
                          <p className="text-xs text-on-surface-variant font-medium leading-relaxed">{service.description}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {step === 'doctor' && (
              <motion.div
                key="doctor"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-primary">Elige un Especialista</h2>
                  <Button variant="ghost" size="sm" onClick={() => handlePrev('service')}>
                    Volver
                  </Button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {DOCTORS.map((doctor) => {
                    const isSelected = formData.doctor === doctor.id;
                    return (
                      <button
                        key={doctor.id}
                        onClick={() => {
                          setFormData({ ...formData, doctor: doctor.id });
                          handleNext('datetime');
                        }}
                        className={`flex items-center gap-6 p-6 rounded-2xl border-2 transition-all text-left ${
                          isSelected ? 'border-primary bg-primary-fixed' : 'border-slate-100 hover:border-primary-fixed hover:bg-slate-50'
                        }`}
                      >
                        <img src={doctor.image} alt={doctor.name} className="w-20 h-20 rounded-2xl object-cover shrink-0" referrerPolicy="no-referrer" />
                        <div>
                          <p className="font-bold text-primary mb-0.5">{doctor.name}</p>
                          <p className="text-xs text-secondary font-bold mb-2">{doctor.specialty}</p>
                          <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wide">{doctor.experience}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {step === 'datetime' && (
              <motion.div
                key="datetime"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-primary">Fecha y Hora</h2>
                  <Button variant="ghost" size="sm" onClick={() => handlePrev('doctor')}>
                    Volver
                  </Button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div>
                    <p className="font-bold text-sm text-on-surface-variant uppercase tracking-widest mb-4">Seleccionar Fecha</p>
                    <div className="grid grid-cols-4 gap-2">
                      {[1,2,3,4,5,6,7,8].map(d => (
                        <button 
                          key={d}
                          onClick={() => setFormData({...formData, date: `2024-05-${d+10}`})}
                          className={`p-3 rounded-xl border-2 font-bold text-sm ${formData.date === `2024-05-${d+10}` ? 'bg-primary text-white border-primary' : 'bg-white text-slate-600 border-slate-100 hover:border-slate-300'}`}
                        >
                          May {d+10}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <p className="font-bold text-sm text-on-surface-variant uppercase tracking-widest mb-4">Seleccionar Hora</p>
                    <div className="grid grid-cols-3 gap-2">
                      {['09:00', '10:00', '11:30', '14:00', '16:30', '17:00'].map(t => (
                        <button 
                          key={t}
                          onClick={() => setFormData({...formData, time: t})}
                          className={`p-3 rounded-xl border-2 font-bold text-sm ${formData.time === t ? 'bg-secondary text-white border-secondary' : 'bg-white text-slate-600 border-slate-100 hover:border-slate-300'}`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                
                <Button 
                  className="w-full" 
                  disabled={!formData.date || !formData.time}
                  onClick={() => handleNext('details')}
                >
                  Continuar
                </Button>
              </motion.div>
            )}

            {step === 'details' && (
              <motion.div
                key="details"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-primary">Información de Contacto</h2>
                  <Button variant="ghost" size="sm" onClick={() => handlePrev('datetime')}>
                    Volver
                  </Button>
                </div>
                
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase text-on-surface-variant tracking-wider">Nombre Completo</label>
                      <input 
                        type="text" 
                        placeholder="Juan Pérez"
                        className="w-full bg-surface-container py-3.5 px-5 rounded-xl border-none focus:ring-2 focus:ring-primary outline-none transition-all font-medium"
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase text-on-surface-variant tracking-wider">Teléfono de Contacto</label>
                      <input 
                        type="tel" 
                        placeholder="+34 600 000 000"
                        className="w-full bg-surface-container py-3.5 px-5 rounded-xl border-none focus:ring-2 focus:ring-primary outline-none transition-all font-medium"
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-on-surface-variant tracking-wider">Correo Electrónico</label>
                    <input 
                      type="email" 
                      placeholder="juan@ejemplo.com"
                      className="w-full bg-surface-container py-3.5 px-5 rounded-xl border-none focus:ring-2 focus:ring-primary outline-none transition-all font-medium"
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                </div>
                
                <Button 
                  variant="secondary" 
                  size="lg" 
                  className="w-full" 
                  disabled={!formData.name || !formData.email || !formData.phone}
                  onClick={() => handleNext('success')}
                >
                  Confirmar Reserva
                </Button>
              </motion.div>
            )}

            {step === 'success' && (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="w-24 h-24 bg-secondary text-white rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl">
                  <Icons.Check className="w-12 h-12" />
                </div>
                <h2 className="text-4xl font-bold text-primary mb-4">¡Cita Solicitada!</h2>
                <p className="text-on-surface-variant text-lg mb-12 max-w-sm mx-auto">
                  Hemos recibido tu solicitud para el <strong>{formData.date}</strong> a las <strong>{formData.time}</strong>. Te contactaremos pronto para confirmar.
                </p>
                <Button size="lg" onClick={() => navigate('/')}>
                  Volver al Inicio
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
