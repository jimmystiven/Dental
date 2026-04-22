import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  Calendar, 
  FileText, 
  Settings, 
  Bell, 
  CreditCard, 
  Activity,
  ArrowUpRight,
  TrendingUp,
  Clock,
  User
} from 'lucide-react';
import Button from '../components/shared/Button';

export default function Portal() {
  const sidebarItems = [
    { icon: LayoutDashboard, label: 'Resumen', active: true },
    { icon: Calendar, label: 'Mis Citas' },
    { icon: FileText, label: 'Recetas' },
    { icon: CreditCard, label: 'Facturación' },
    { icon: Settings, label: 'Ajustes' },
  ];

  return (
    <div className="pt-20 min-h-screen bg-[#F4F7FB] flex">
      {/* Sidebar - Inspired directly by Bento Theme Design */}
      <aside className="w-24 bg-white border-r border-slate-200 hidden md:flex flex-col items-center py-10 gap-12 shrink-0">
        <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-100 mb-4">
            <div className="w-6 h-6 bg-white rounded-md"></div>
        </div>
        
        <div className="flex flex-col gap-10">
            {sidebarItems.map((item, i) => (
                <div 
                    key={item.label} 
                    className={`p-3 rounded-2xl cursor-pointer transition-all ${item.active ? 'bg-indigo-50 text-primary shadow-sm' : 'text-slate-300 hover:text-slate-500'}`}
                    title={item.label}
                >
                    <item.icon className="w-7 h-7" />
                </div>
            ))}
        </div>

        <div className="mt-auto w-10 h-10 bg-slate-100 rounded-full border border-slate-200 overflow-hidden cursor-pointer hover:border-primary transition-all">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQyuML4ytSMlhX4fggjm8JQFLtXIYoPwVIqFaz45kjPfjAJLYyme0HQuH1TQlfKVQ2wRiug6X7nhEeF4aytngmk9meV_4uTP5fUuZEZ9AjFKexSPDesOvrfkEDbd2YLLt0JRo__DklJb-PalI_IRcAX0JIQKJwHjO0o9pD_4QgOsPx90fzO-vSiIOmxDjdQHSwUlwVXHKv4J4SsmlcVrZHZpH-SHPXH_0v4s1k5jLID3du3y1YXXZdDYSeVHIgKgKFG7XH4oemDQOE" alt="Profile" className="w-full h-full object-cover" />
        </div>
      </aside>

      {/* Main Stats Area */}
      <main className="flex-1 p-10 max-w-[1400px] mx-auto">
        <header className="flex justify-between items-end mb-12">
            <div>
                <h1 className="text-3xl font-bold text-secondary tracking-tight">Portal del Paciente</h1>
                <p className="text-on-surface-variant font-medium">Bienvenido de nuevo, Sarah Johnson</p>
            </div>
            <div className="flex gap-4">
                <button className="p-3 bg-white border border-slate-200 rounded-2xl text-on-surface-variant hover:bg-slate-50 transition-all relative">
                    <Bell className="w-6 h-6" />
                    <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white"></span>
                </button>
                <Button variant="primary" className="rounded-2xl">Nueva Cita</Button>
            </div>
        </header>

        {/* Bento Grid Portal Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-6 h-full">
            {/* Health Velocity Large Card */}
            <div className="md:col-span-2 md:row-span-2 bento-card p-10 flex flex-col">
                <div className="flex justify-between items-start mb-8">
                    <span className="px-3 py-1 bg-indigo-50 text-primary text-[10px] font-bold rounded-full tracking-widest uppercase">SALUD BUCAL</span>
                    <button className="w-8 h-8 rounded-full hover:bg-slate-50 flex items-center justify-center text-slate-300">
                        <ArrowUpRight className="w-5 h-5" />
                    </button>
                </div>
                <h2 className="text-2xl font-bold tracking-tight text-secondary mb-2">Progreso del Tratamiento</h2>
                <p className="text-on-surface-variant text-sm font-medium mb-10">Su índice de salud dental ha mejorado un 15% este trimestre.</p>
                
                <div className="mt-auto flex items-end gap-3 h-48">
                    {[35, 55, 45, 85, 65, 95, 75].map((h, i) => (
                        <div key={i} className="flex-1 bg-indigo-50 rounded-2xl relative group overflow-hidden cursor-default">
                             <motion.div 
                                initial={{ height: 0 }}
                                animate={{ height: `${h}%` }}
                                transition={{ duration: 1, delay: i * 0.1 }}
                                className={`w-full absolute bottom-0 rounded-2xl ${i === 5 ? 'bg-primary' : 'bg-indigo-300'}`}
                             />
                        </div>
                    ))}
                </div>
            </div>

            {/* Next Appointment Card */}
            <div className="md:col-span-2 bento-card-indigo p-8 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                    <div>
                        <h3 className="text-2xl font-bold text-white mb-1">Próxima Visita</h3>
                        <p className="text-indigo-100 text-sm opacity-80">Mañana a las 10:30 AM</p>
                    </div>
                    <div className="w-14 h-14 bg-white/20 rounded-2xl backdrop-blur-md flex items-center justify-center">
                        <Calendar className="w-7 h-7 text-white" />
                    </div>
                </div>
                
                <div className="mt-8 flex items-center gap-5 bg-white/10 p-5 rounded-2xl border border-white/10">
                    <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCM_1olCXtU9keXzoQHyJtEQC06ro3MlEdWG5AY0QhX2NVhSqRHdN_WhDSz_AQ-vo7tofqsyskJLXcUN6R8_IrG0ip0Bxetl0cj1EuNmgXUSKZ4rOgkjQsFN11FNHAmPq09jXeRluhllCIdSXnZo5FT0uwZ9xBc_odKGfAi1pzpV3kRZEaNCRFVOL-6ZASA-8fH4tpqvOobg0pwogBF1nZRNvK0DoUU2VmmBRoGePPsduAQ2DcyKqXM-FIoMnP-95khZSjrNta3iGZP" className="w-12 h-12 rounded-xl object-cover" alt="" referrerPolicy="no-referrer" />
                    <div>
                        <p className="text-white font-bold">Dr. Sarah Jensen</p>
                        <p className="text-xs text-indigo-100 font-medium">Revisión de Carillas</p>
                    </div>
                    <div className="ml-auto text-right">
                        <button className="text-xs font-bold text-white underline underline-offset-4 hover:opacity-80">Ver Mapa</button>
                    </div>
                </div>
                <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
            </div>

            {/* Micro Stats Card 1 */}
            <div className="bento-card p-6 flex flex-col items-center justify-center text-center">
                <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center mb-4">
                    <Activity className="w-7 h-7 text-emerald-600" />
                </div>
                <div className="text-2xl font-bold text-secondary tracking-tight">0% Placa</div>
                <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest mt-1">Nivel de Higiene</p>
            </div>

            {/* Micro Stats Card 2 */}
            <div className="bento-card-dark p-6 flex items-center gap-6">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                    <TrendingUp className="w-6 h-6 text-indigo-300" />
                </div>
                <div>
                   <p className="text-xl font-bold text-white tracking-tight">92</p>
                   <p className="text-[10px] text-indigo-300 font-bold uppercase tracking-widest leading-none">Score Dental</p>
                </div>
            </div>
        </div>
      </main>
    </div>
  );
}
