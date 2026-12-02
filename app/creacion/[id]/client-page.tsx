'use client';

import Sidebar from '@/components/sidebar';
import Link from 'next/link';
import Footer from '@/components/footer';
import { ArrowLeft, Download } from 'lucide-react';
import { notFound, useParams } from 'next/navigation';
import BannerMedia from '@/components/banner-media';
import { proyectosData } from './data';
import GalleryTabs from '@/components/gallery-tabs';



export default function ProyectoPage() {
  const params = useParams();
  const id = params.id as string;
  const proyecto = proyectosData[id];

  if (!proyecto) {
    notFound();
  }

  return (
    <main className="relative min-h-screen bg-stone-50 dark:bg-slate-950 text-slate-700 dark:text-slate-200 font-sans overflow-x-hidden selection:bg-blue-500/30 pt-20 transition-colors duration-500">
      <Sidebar />
      
      <div className="max-w-5xl mx-auto px-6 lg:px-10 py-12">
        <Link href="/creacion" className="inline-flex items-center gap-2 text-amber-600 dark:text-amber-500 hover:text-amber-500 dark:hover:text-amber-400 font-medium mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Volver a Creación
        </Link>
        
        <BannerMedia 
          image={proyecto.image} 
          videoUrl={proyecto.videoUrl} 
          title={proyecto.title} 
          subtitle={proyecto.subtitle}
          accentColor="amber"
        />

        <div className="flex flex-col lg:flex-row gap-12">
          <div className="w-full lg:w-2/3 space-y-12">
            <GalleryTabs 
              description={[...proyecto.contexto, proyecto.sumilla]} 
              gallery={proyecto.gallery} 
              accentColor="amber"
            />
          </div>

          <div className="w-full lg:w-1/3 space-y-8">
            <div className="bg-white dark:bg-slate-900 border border-amber-500/20 rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Ficha Técnica</h3>
              
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-bold text-amber-600 dark:text-amber-500 uppercase tracking-wider mb-1">Director Artístico y Musical</h4>
                  <p className="text-slate-700 dark:text-slate-300">{proyecto.director}</p>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-amber-600 dark:text-amber-500 uppercase tracking-wider mb-1">Duración</h4>
                  <p className="text-slate-700 dark:text-slate-300">{proyecto.duracion}</p>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-amber-600 dark:text-amber-500 uppercase tracking-wider mb-1">Formato</h4>
                  <p className="text-slate-700 dark:text-slate-300">{proyecto.formato}</p>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-amber-500/20 rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Conceptos Claves</h3>
              <ul className="list-disc pl-5 space-y-2 text-slate-600 dark:text-slate-300">
                {proyecto.conceptos.map((c: string, i: number) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-amber-500/20 rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Conformación Artística Mínima</h3>
              <ul className="list-disc pl-5 space-y-2 text-slate-600 dark:text-slate-300">
                {proyecto.conformacion.map((c: string, i: number) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-4">
              <button className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-amber-600 hover:bg-amber-500 text-white rounded-xl font-medium transition-colors shadow-[0_0_20px_rgba(245,158,11,0.3)]">
                <Download className="w-5 h-5" />
                Descargar Ficha Técnica (PDF)
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </main>
  );
}
