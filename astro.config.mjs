// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Jika deploy ke https://username.github.io/nama-repo/, ubah base menjadi '/nama-repo'
// atau set environment variable ASTRO_BASE='/nama-repo' saat build.
const base = process.env.ASTRO_BASE || '/wahab-portofolio';

export default defineConfig({
  site: process.env.ASTRO_SITE || 'https://dinggasukapaus.github.io',
  base,
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
