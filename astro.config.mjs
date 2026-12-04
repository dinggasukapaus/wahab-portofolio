// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Jika deploy ke https://username.github.io/nama-repo/, ubah base menjadi '/nama-repo'
// atau set environment variable ASTRO_BASE='/nama-repo' saat build.
const base = process.env.ASTRO_BASE || '/';

export default defineConfig({
  site: process.env.ASTRO_SITE || 'https://github.com/dinggasukapaus/wahab-portofolio',
  base,
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
