import ProgramaPage from './client-page';
import { programasData } from './data';

// Necesario para la exportación estática: genera una página HTML por cada id.
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(programasData).map((id) => ({ id }));
}

export default function Page() {
  return <ProgramaPage />;
}
