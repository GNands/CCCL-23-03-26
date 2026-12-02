import RecursoPage from './client-page';
import { recursosData } from './data';

// Necesario para la exportación estática: genera una página HTML por cada id.
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(recursosData).map((id) => ({ id }));
}

export default function Page() {
  return <RecursoPage />;
}
