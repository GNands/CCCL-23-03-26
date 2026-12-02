import TrabajemosJuntosDetailPage from './client-page';
import { serviciosData } from './data';

// Necesario para la exportación estática: genera una página HTML por cada id.
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(serviciosData).map((id) => ({ id }));
}

export default function Page() {
  return <TrabajemosJuntosDetailPage />;
}
