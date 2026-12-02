'use client';

import Sidebar from '@/components/sidebar';
import Link from 'next/link';
import Footer from '@/components/footer';
import { ArrowLeft, CheckCircle2, MessageSquare } from 'lucide-react';
import { notFound, useParams } from 'next/navigation';
import { serviciosData } from './data';
import BannerMedia from '@/components/banner-media';



export default function TrabajemosJuntosDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const servicio = serviciosData[id];

  if (!servicio) {
    notFound();
  }

  return (
    <main className="relative min-h-screen bg-stone-50 dark:bg-slate-950 text-slate-700 dark:text-slate-200 font-sans overflow-x-hidden selection:bg-blue-500/30 pt-20 transition-colors duration-500">
      <Sidebar />
      
      <div className="max-w-5xl mx-auto px-6 lg:px-10 py-12">
        <Link href="/trabajemos-juntos" className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-500 hover:text-blue-500 dark:hover:text-blue-400 font-medium mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Volver a Trabajemos juntos
        </Link>
        
        <BannerMedia 
          image={servicio.image} 
          videoUrl={servicio.videoUrl} 
          title={servicio.title} 
          subtitle={servicio.subtitle}
          accentColor="blue"
        />

        <div className="flex flex-col lg:flex-row gap-12">
          <div className="w-full lg:w-2/3 space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 border-b border-blue-500/20 pb-2">Descripción del Servicio</h2>
              <div className="space-y-4 text-slate-600 dark:text-slate-300 leading-relaxed text-lg">
                {servicio.description.map((p: string, i: number) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </section>
          </div>

          <div className="w-full lg:w-1/3 space-y-8">
            <div className="bg-white dark:bg-slate-900 border border-blue-500/20 rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">¿Qué incluye?</h3>
              
              <ul className="space-y-4">
                {servicio.features.map((feature: string, i: number) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-500 shrink-0 mt-0.5" />
                    <span className="text-slate-700 dark:text-slate-300">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link href="/contacto" className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-medium transition-colors shadow-[0_0_20px_rgba(37,99,235,0.3)]">
              <MessageSquare className="w-5 h-5" />
              Solicitar Cotización
            </Link>
          </div>
        </div>
      </div>
      
      <Footer />
    </main>
  );
}
