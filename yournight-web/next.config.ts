import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";
// Solo en producción (GitHub Pages); en local la web se sirve en la raíz
const basePath = isProd ? "/YourNight-Web" : "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  // Next no enlaza app/favicon.ico cuando hay basePath: public/favicon.ico se enlaza a mano en el layout con esta ruta
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
