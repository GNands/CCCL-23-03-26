'use client';

import Sidebar from '@/components/sidebar';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowLeft, Download } from 'lucide-react';
import { notFound, useParams } from 'next/navigation';
import BannerMedia from '@/components/banner-media';
import { programasData } from './data';
import GalleryTabs from '@/components/gallery-tabs';



const talleresEventos = [
  {
    title: 'Danza de las Tijeras',
    description: 'Aprende los pasos y acrobacias de esta danza milenaria.',
    image: 'https://picsum.photos/seed/tijeras_t/400/300'
  },
  {
    title: 'Violín Andino',
    description: 'Técnica y repertorio tradicional del violín ayacuchano.',
    image: 'https://picsum.photos/seed/violin_t/400/300'
  },
  {
    title: 'Arpa Andina',
    description: 'Domina el instrumento base de la música Chanka.',
    image: 'https://picsum.photos/seed/arpa_t/400/300'
  },
  {
    title: 'Canto Quechua',
    description: 'Interpretación de huaynos y yaravíes en lengua originaria.',
    image: 'https://picsum.photos/seed/canto_t/400/300'
  },
  {
    title: 'Artesanía',
    description: 'Talleres de cerámica, tejido y retablo ayacuchano.',
    image: 'https://picsum.photos/seed/artesania_t/400/300'
  }
];

// Add eventos to talleres-formativos data
programasData['talleres-formativos'].eventos = talleresEventos;
programasData['danza-de-las-tijeras'].eventos = talleresEventos.filter(e => e.title === 'Danza de las Tijeras');

export default function ProgramaPage() {
  const params = useParams();
  const id = params.id as string;
  const programa = programasData[id];

  if (!programa) {
    notFound();
  }

  return (
    <main className="relative min-h-screen bg-stone-50 dark:bg-slate-950 text-slate-700 dark:text-slate-200 font-sans overflow-x-hidden selection:bg-blue-500/30 pt-20 transition-colors duration-500">
      <Sidebar />
      
      <div className="max-w-5xl mx-auto px-6 lg:px-10 py-12">
        <Link href="/educatividad" className="inline-flex items-center gap-2 text-emerald-600 dark:text-emerald-500 hover:text-emerald-500 dark:hover:text-emerald-400 font-medium mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Volver a Educatividad
        </Link>
        
        <BannerMedia 
          image={programa.image} 
          videoUrl={programa.videoUrl} 
          title={programa.title} 
          subtitle={programa.subtitle}
          accentColor="emerald"
        />

        <div className="flex flex-col lg:flex-row gap-12">
          <div className="w-full lg:w-2/3 space-y-12">
            <GalleryTabs 
              description={[...programa.contexto, programa.sumilla]} 
              gallery={programa.gallery} 
              accentColor="emerald"
            />
          </div>

          <div className="w-full lg:w-1/3 space-y-8">
            <div className="bg-white dark:bg-slate-900 border border-emerald-500/20 rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Ficha Técnica</h3>
              
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-bold text-emerald-600 dark:text-emerald-500 uppercase tracking-wider mb-1">Dirección</h4>
                  <p className="text-slate-700 dark:text-slate-300">{programa.director}</p>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-emerald-600 dark:text-emerald-500 uppercase tracking-wider mb-1">Duración</h4>
                  <p className="text-slate-700 dark:text-slate-300">{programa.duracion}</p>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-emerald-600 dark:text-emerald-500 uppercase tracking-wider mb-1">Formato</h4>
                  <p className="text-slate-700 dark:text-slate-300">{programa.formato}</p>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-emerald-500/20 rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Conceptos Claves</h3>
              <ul className="list-disc pl-5 space-y-2 text-slate-600 dark:text-slate-300">
                {programa.conceptos.map((c: string, i: number) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-emerald-500/20 rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Conformación</h3>
              <ul className="list-disc pl-5 space-y-2 text-slate-600 dark:text-slate-300">
                {programa.conformacion.map((c: string, i: number) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-4">
              <button className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-medium transition-colors shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                <Download className="w-5 h-5" />
                Descargar Brochure (PDF)
              </button>
            </div>
          </div>
        </div>

        {/* Carrusel de Eventos/Talleres */}
        {programa.eventos && (
          <div className="mt-24">
            <div className="flex items-center justify-between mb-12">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-emerald-600 dark:text-emerald-500 mb-2 block">Explora</span>
                <h3 className="text-3xl font-serif font-bold text-slate-900 dark:text-white">
                  {id === 'talleres-formativos' ? 'Nuestras especialidades' : 'Nuestras funciones'}
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {programa.eventos.map((evento: any, i: number) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="group bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-emerald-500/10 hover:border-emerald-500/30 transition-all shadow-lg hover:shadow-emerald-500/10"
                >
                  <div className="relative aspect-video overflow-hidden">
                    <Image 
                      src={evento.image} 
                      alt={evento.title} 
                      fill 
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{evento.title}</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400 font-light leading-relaxed">
                      {evento.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
      
      {/* Footer */}
      <footer className="border-t border-emerald-500/20 py-8 text-center text-xs lg:text-sm text-slate-500 dark:text-slate-400 bg-stone-50 dark:bg-slate-950 relative z-20 mt-20 overflow-hidden transition-colors duration-500">
        {/* Glow Bottom Center */}
        <div className="absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-rose-400/20 dark:bg-rose-600/20 blur-[100px] rounded-full pointer-events-none z-0 transition-colors duration-500" />
        <p className="relative z-10">© {new Date().getFullYear()} Centro Cultural Chimango Lares. Todos los derechos reservados.</p>
      </footer>
    </main>
  );
}
