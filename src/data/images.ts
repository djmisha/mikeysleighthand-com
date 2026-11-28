import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';
import hero01 from '../assets/images/hero-01.webp';
import hero02 from '../assets/images/hero-02.webp';
import hero03 from '../assets/images/hero-03.webp';
import hero04 from '../assets/images/hero-04.webp';
import hero05 from '../assets/images/hero-05.webp';
import hero06 from '../assets/images/hero-06.webp';
import hero07 from '../assets/images/hero-07.webp';
import hero08 from '../assets/images/hero-08.webp';
import hero09 from '../assets/images/hero-09.webp';
import hero10 from '../assets/images/hero-10.webp';

const QUALITY = 75;

function sized(src: ImageMetadata, width: number) {
  return getImage({
    src,
    format: 'webp',
    width: Math.min(width, src.width),
    quality: QUALITY,
  });
}

export function getHeroLcpSet() {
  return Promise.all([640, 960, 1280].map((width) => sized(hero01, width)));
}

export function getSceneBackgrounds() {
  const sources = [hero02, hero03, hero04, hero05, hero06, hero07, hero08, hero09, hero10];
  return Promise.all(sources.map((src) => sized(src, 1280)));
}

export function getOgImage() {
  return sized(hero06, 1200);
}
