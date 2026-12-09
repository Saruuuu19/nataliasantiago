import type { ImageMetadata } from "astro";
import batut from "@/assets/portafolio-images/batut-waffles.avif";
import eventDrums from "@/assets/portafolio-images/event-drums.avif";
import eventPainting from "@/assets/portafolio-images/event-painting.avif";
import lookbook from "@/assets/portafolio-images/lookbook-zharick.avif";
import restorationFlyer from "@/assets/portafolio-images/restoration-flyer.avif";
import tallerNinos from "@/assets/portafolio-images/taller-lectura-ninos.avif";
import viviCloseup from "@/assets/portafolio-images/vivi-closeup.avif";
import viviPortrait from "@/assets/portafolio-images/vivi-portrait.avif";
import elParrishPoster from "@/assets/portafolio-videos/el-parrish-poster.avif";
import elParrish from "@/assets/portafolio-videos/el-parrish.webm";
import snakFitsMePoster from "@/assets/portafolio-videos/snak-fits-me-poster.avif";
import snakFitsMe from "@/assets/portafolio-videos/snak-fits-me.webm";

export type GalleryImageItem = {
  type: "image";
  src: ImageMetadata;
  alt: string;
};

export type GalleryVideoItem = {
  type: "video";
  src: string;
  alt: string;
  poster?: ImageMetadata;
};

export type GalleryItem = GalleryImageItem | GalleryVideoItem;

export type LightboxItem =
  | { type: "image"; src: string; alt: string }
  | { type: "video"; src: string; alt: string; poster?: string };

export type Service = {
  title: string;
  description: string;
  tags: string[];
  gallery?: GalleryItem[];
};

/** Serializes Astro image/video gallery entries into plain URLs for the client lightbox. */
export function serializeGallery(items: GalleryItem[]): LightboxItem[] {
  return items.map((item) =>
    item.type === "video"
      ? {
          type: "video",
          src: item.src,
          alt: item.alt,
          ...(item.poster ? { poster: item.poster.src } : {}),
        }
      : {
          type: "image",
          src: item.src.src,
          alt: item.alt,
        },
  );
}

export const SERVICES: Service[] = [
  {
    title: "Producción audiovisual",
    description:
      "Contenido que frena el scroll: de la idea al corte final, piezas pensadas para que tu audiencia se detenga, mire y actúe.",
    tags: ["Ads", "Reels", "Video de marca"],
    gallery: [
      {
        type: "video",
        src: snakFitsMe,
        poster: snakFitsMePoster,
        alt: "Reel producido por Natalia para Snak",
      },
      {
        type: "video",
        src: elParrish,
        poster: elParrishPoster,
        alt: "Reel producido por Natalia para El Parrish",
      },
    ],
  },
  {
    title: "Branding y diseño",
    description: "Una marca que se reconoce al primer vistazo.",
    tags: ["Identidad visual", "Piezas gráficas", "Diseño para redes"],
    gallery: [
      {
        type: "image",
        src: batut,
        alt: "Empaque de Batut diseñado por Natalia",
      },
      {
        type: "image",
        src: lookbook,
        alt: "Lookbook editorial de moda diseñado por Natalia",
      },
      {
        type: "image",
        src: restorationFlyer,
        alt: "Flyer Restoration Service diseñado por Natalia",
      },
      {
        type: "image",
        src: tallerNinos,
        alt: "Pieza gráfica infantil ¡Leer es una aventura!",
      },
    ],
  },
  {
    title: "Fotografía",
    description: "Imágenes que venden antes de leer el precio.",
    tags: ["Producto", "Retrato", "Sesiones de marca"],
    gallery: [
      {
        type: "image",
        src: viviPortrait,
        alt: "Retrato fotografiado por Natalia",
      },
      {
        type: "image",
        src: viviCloseup,
        alt: "Primer plano fotografiado por Natalia",
      },
      {
        type: "image",
        src: eventPainting,
        alt: "Fotografía de evento infantil con pintura",
      },
      {
        type: "image",
        src: eventDrums,
        alt: "Fotografía de evento infantil en batería",
      },
    ],
  },
];
