import type {NextConfig} from 'next';
import {PHASE_DEVELOPMENT_SERVER} from 'next/constants';

export default function nextConfig(phase: string): NextConfig {
  const isDev = phase === PHASE_DEVELOPMENT_SERVER;

  return {
    reactStrictMode: true,
    eslint: {
      ignoreDuringBuilds: true,
    },
    typescript: {
      ignoreBuildErrors: false,
    },
    // Exportación estática: `npm run build` genera la carpeta /out,
    // que es la que se sube a public_html en cPanel.
    output: isDev ? undefined : 'export',
    trailingSlash: true,
    images: {
      // En un hosting estático no existe el optimizador de imágenes de Next.
      unoptimized: true,
    },
    // En desarrollo (npm run dev) se activa app/api/cms/route.dev.ts, que
    // imita a public/cms.php usando las variables del archivo .env.
    // En el build final ese archivo se ignora y la web usa cms.php.
    pageExtensions: isDev ? ['dev.ts', 'tsx', 'ts', 'jsx', 'js'] : ['tsx', 'ts', 'jsx', 'js'],
    ...(isDev
      ? {
          async rewrites() {
            // beforeFiles: tiene prioridad sobre public/cms.php (que en tu PC no se ejecuta).
            return {beforeFiles: [{source: '/cms.php', destination: '/api/cms'}]};
          },
        }
      : {}),
    transpilePackages: ['motion'],
    webpack: (config, {dev}) => {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      if (dev && process.env.DISABLE_HMR === 'true') {
        config.watchOptions = {
          ignored: /.*/,
        };
      }
      return config;
    },
  };
}
