import { motion } from 'motion/react';
import { Camera, Eye, Sparkles, Activity } from 'lucide-react';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const images = [
  {
    title: 'Modern Clinic Entrance',
    category: 'Facility',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBOl_73Q7JSt1pBLpmFazNXqsCQ7ePzAO5NlQnjONyrVqPwMEJbeskadWxvEEoZuiCGui16JHGbaPOSBNdPGvCUNI9WNRv0u1VaoD9_jgNPB6rYpbSllx8k9eoFn5fatS4FUKBJnkSx8qm5-frGPCHwlAZD7xSwF7Vo9rwdbIDaFqBgazpfvVTwGiC26f3rFzTQ_STSI2WNy4rEbi2p3Ol2e_3XVqjY_RC__dp6FdZMM8jduZS7b_Vo3fNIj2ddN-9-eCH9raOiCLyR',
    size: 'large'
  },
  {
    title: 'Smile Transformation',
    category: 'Results',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAyrdBMRt94DaMty0peQ59hbUgUyt16GrAeHRtxjwbgJXvpVqXc3ndoa4yRKgJOiIARjxh_BKPsUpJ9SU6RRoX2igSE6Sqtzi1xgwj4_f2aZRE1Cfa6sldEGmo0yMRYRHreGgZimXh2NFJuu85mkdN7zX1G-ldrG13YoztOWfgvzolt51OnB4F6XPkS5DECclGFTNAkM1Wv7nr7suTWmiLjur9nBDwOSK5G3xMsg7YpbhfugXoJ6nzAZxCd5NxsEgtSY7NtU9tJhQ8k',
    size: 'tall'
  },
  {
    title: 'Digital Diagnostics',
    category: 'Technology',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNimb8hRJh-OCUANnt5MXk5yfPZgQG0ktvgKO4uMXxPqcxbXu92ouF_F3KGLX5jzPP-vaut_bbupT6J4HAGlRkzwqW9yY1F8D4T2RFgiuDI6ZU3p4yOp1A8eQ431c6v0rnHP9dLf-yloLS2MaOHJEdkx1n_eoaZkd4JWq0dDn7uW5LCKpdgXiUxy1iz5m0bD0j3W3o44EZAtILtsmPTgF2Bg_s8-6IEdsR1lOJpPI3IVKcthewh-ptZnySzbA4qcMi45r4tdGemRyV',
    size: 'square'
  },
  {
    title: 'Patient Comfort Zone',
    category: 'Experience',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDZiwXk_PQZnmfWU7vhDYlZaKItbU1rzkzk3_rPPnFBnqBmAD-6g-LaCxjYQqaz9OsouLLv7edoHWRC65Yp3cJ1Xu2KhjrPmWtFgzqUMxPQhuVQST_ZSukdbn0KSGvVRwNNac8XoHPQ8Ds8o9pVqudM4cFzgTErjyrug0oVHBlSR5yvJ4d9BiM2cCUFlFm5xDqsFH6mxKk1q9LQp3hU2bUEbibSA0cfvw_zO5trZxjlOomwEOTNIvMA8RZgTcMelpeoM94ZPmeVgl7o',
    size: 'wide'
  }
];

export default function Gallery() {
  return (
    <div className="pt-20 pb-32">
      <section className="bg-surface-container py-24">
        <div className="max-w-[1280px] mx-auto px-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-3xl"
          >
            <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-bold rounded-full mb-6 block w-fit tracking-wider uppercase">Portfolio Visual</span>
            <h1 className="text-5xl font-bold tracking-tight text-secondary mb-6">Nuestra Clínica en Imágenes</h1>
            <p className="text-xl text-on-surface-variant leading-relaxed font-medium">
              Explore nuestras instalaciones de vanguardia y sea testigo de las transformaciones reales que logramos cada día en PureDental.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-[1280px] mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-5 md:h-[900px]">
            {/* Bento Image Grid */}
            <motion.div 
              {...fadeInUp}
              className="md:col-span-2 md:row-span-2 bento-card relative overflow-hidden group cursor-pointer"
            >
              <img src={images[0].image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-10">
                <span className="text-indigo-300 text-xs font-bold uppercase tracking-widest mb-2">{images[0].category}</span>
                <h3 className="text-2xl font-bold text-white">{images[0].title}</h3>
              </div>
            </motion.div>

            <motion.div 
              {...fadeInUp}
              className="md:col-span-2 bento-card relative overflow-hidden group cursor-pointer h-[400px] md:h-auto"
            >
              <img src={images[1].image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-10">
                <span className="text-indigo-300 text-xs font-bold uppercase tracking-widest mb-2">{images[1].category}</span>
                <h3 className="text-2xl font-bold text-white">{images[1].title}</h3>
              </div>
            </motion.div>

            <motion.div 
              {...fadeInUp}
              className="md:col-span-1 bento-card relative overflow-hidden group cursor-pointer"
            >
              <img src={images[2].image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-indigo-300 text-[10px] font-bold uppercase tracking-widest mb-1">{images[2].category}</span>
                <h4 className="text-lg font-bold text-white leading-tight">{images[2].title}</h4>
              </div>
            </motion.div>

            <motion.div 
              {...fadeInUp}
              className="md:col-span-1 bento-card relative overflow-hidden group cursor-pointer"
            >
              <div className="absolute inset-0 bg-primary flex flex-col items-center justify-center text-center p-8 text-white">
                <Camera className="w-10 h-10 mb-4 opacity-50" />
                <h4 className="text-xl font-bold mb-2">Más de 500 Sonrisas</h4>
                <p className="text-sm opacity-80 font-medium tracking-tight">Vea nuestro feed de Instagram para actualizaciones diarias.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Video / Action Section */}
      <section className="bg-secondary mx-8 rounded-[3rem] py-24 overflow-hidden relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none opacity-[0.05]">
          <Activity className="w-full h-full" />
        </div>
        <div className="max-w-[1280px] mx-auto px-8 text-center relative z-10 text-white">
          <span className="text-indigo-300 font-bold uppercase tracking-widest text-xs mb-6 block">Tour Virtual</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight">Viva la experiencia PureDental</h2>
          <p className="text-lg opacity-80 mb-12 max-w-2xl mx-auto leading-relaxed">
            Hemos diseñado nuestra clínica pensando en su tranquilidad. Descubra un espacio donde la medicina se encuentra con el confort.
          </p>
          <div className="flex justify-center gap-4">
             <button className="px-8 py-4 bg-white text-secondary font-bold rounded-2xl hover:bg-indigo-50 transition-colors">Ver Video Tour</button>
             <button className="px-8 py-4 bg-white/10 text-white font-bold rounded-2xl hover:bg-white/20 transition-colors backdrop-blur-md">Ubicación 360°</button>
          </div>
        </div>
      </section>
    </div>
  );
}
