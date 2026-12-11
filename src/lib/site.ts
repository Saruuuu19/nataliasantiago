export const SITE = {
  name: "Natalia Santiago",
  title: "Natalia Santiago | Audiovisual, Branding y Fotografía",
  description:
    "Portafolio de Natalia Santiago en Barranquilla, Colombia. Producción audiovisual, branding, diseño gráfico y fotografía para marcas que buscan destacar.",
} as const;

export const WHATSAPP_NUMBER = "573133151110";

export const CONTACT = {
  phone: "+57 313 315 1110",
  phoneHref: `tel:+${WHATSAPP_NUMBER}`,
  email: "nataliasantiago.vf@gmail.com",
  emailHref: "mailto:nataliasantiago.vf@gmail.com",
} as const;

export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const NAV_LINKS = [
  { label: "Sobre mí", href: "/#about" },
  { label: "Servicios", href: "/#services" },
  { label: "Redes Sociales", href: "/#socials" },
  { label: "Contacto", href: "/#contact" },
] as const;
