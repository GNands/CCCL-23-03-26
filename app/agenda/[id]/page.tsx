import EventoPage from './client-page';
import { eventosData } from './data';

// Necesario para la exportación estática: genera una página HTML por cada id.
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(eventosData).map((id) => ({ id }));
}

export default function Page() {
  return <EventoPage />;
}
