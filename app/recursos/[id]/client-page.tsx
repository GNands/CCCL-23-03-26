'use client';

import Sidebar from '@/components/sidebar';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Download } from 'lucide-react';
import { notFound, useParams } from 'next/navigation';
import BannerMedia from '@/components/banner-media';
import { recursosData } from './data';
import GalleryTabs from '@/components/gallery-tabs';



export default function RecursoPage() {
  const params = useParams();
  const id = params.id as string;
  const recurso = recursosData[id];

  if (!recurso) {
    notFound();
  }

  return (
    <main className="relative min-h-screen bg-stone-50 dark:bg-slate-950 text-slate-700 dark:text-slate-200 font-sans overflow-x-hidden selection:bg-blue-500/30 pt-20 transition-colors duration-500">
      <Sidebar />
      
      <div className="max-w-5xl mx-auto px-6 lg:px-10 py-12">
        <Link href="/recursos" className="inline-flex items-center gap-2 text-purple-600 dark:text-purple-500 hover:text-purple-500 dark:hover:text-purple-400 font-medium mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Volver a Recursos
        </Link>
        
        <BannerMedia 
          image={recurso.image} 
          videoUrl={recurso.videoUrl} 
          title={recurso.title} 
          subtitle={recurso.subtitle}
          accentColor="purple"
        />

        <div className="flex flex-col lg:flex-row gap-12">
          <div className="w-full lg:w-2/3 space-y-8">
            <GalleryTabs 
              description={recurso.description} 
              gallery={recurso.gallery} 
              accentColor="purple"
            />
          </div>

          <div className="w-full lg:w-1/3 space-y-8">
            <div className="bg-white dark:bg-slate-900 border border-purple-500/20 rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Contenido Destacado</h3>
              
              <div className="space-y-6">
                {recurso.items.map((item: any, i: number) => (
                  <div key={i} className="group cursor-pointer">
                    <div className="relative w-full aspect-video rounded-lg overflow-hidden mb-3">
                      <Image src={item.image} alt={item.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300" />
                    </div>
                    <h4 className="font-bold text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">{item.title}</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{item.type}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <button className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-purple-600 hover:bg-purple-500 text-white rounded-xl font-medium transition-colors shadow-[0_0_20px_rgba(147,51,234,0.3)]">
              <Download className="w-5 h-5" />
              Solicitar Acceso Completo
            </button>
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <footer className="border-t border-purple-500/20 py-8 text-center text-xs lg:text-sm text-slate-500 dark:text-slate-400 bg-stone-50 dark:bg-slate-950 relative z-20 mt-20 overflow-hidden transition-colors duration-500">
        {/* Glow Bottom Center */}
        <div className="absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-rose-400/20 dark:bg-rose-600/20 blur-[100px] rounded-full pointer-events-none z-0 transition-colors duration-500" />
        <p className="relative z-10">© {new Date().getFullYear()} Centro Cultural Chimango Lares. Todos los derechos reservados.</p>
      </footer>
    </main>
  );
}
