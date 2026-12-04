export const SITE_MEDIA = {
  hero: "/images/hero-vehicle.jpg",
  heroVideo: "/video/hero.mp4",
  processSnowFoam: "/images/process-snow-foam.jpg",
  processShampoo: "/images/process-shampoo.jpg",
  processBucket: "/images/process-bucket.jpg",
  processWheels: "/images/process-wheels.jpg",
  processPressure: "/images/process-pressure.jpg",
  processBrushes: "/images/process-brushes.jpg",
  processInterior: "/images/process-interior.jpg",
  aboutPortrait: "/images/about-portrait.jpg",
} as const;

export type MediaKey = keyof typeof SITE_MEDIA;

export const PROCESS_MEDIA = [
  SITE_MEDIA.processSnowFoam,
  SITE_MEDIA.processShampoo,
  SITE_MEDIA.processBucket,
  SITE_MEDIA.processWheels,
  SITE_MEDIA.processPressure,
  SITE_MEDIA.processBrushes,
  SITE_MEDIA.processInterior,
] as const;
