import { SERVICES } from "@/data/services";
import { SOCIAL_PROFILES } from "@/data/socials";
import { CONTACT, SITE } from "@/lib/site";

export function buildHomeJsonLd(siteUrl?: URL) {
  const origin = siteUrl?.origin;
  const personId = origin ? `${origin}/#person` : "#person";
  const websiteId = origin ? `${origin}/#website` : "#website";
  const serviceId = origin ? `${origin}/#service` : "#service";

  const sameAs = Object.values(SOCIAL_PROFILES).map((profile) => profile.href);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: SITE.name,
        description: SITE.description,
        inLanguage: "es-CO",
        ...(origin ? { url: origin } : {}),
        publisher: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: SITE.name,
        jobTitle: "Productora audiovisual, diseñadora gráfica y fotógrafa",
        description: SITE.description,
        email: CONTACT.emailHref,
        telephone: CONTACT.phone,
        ...(origin ? { url: origin } : {}),
        sameAs,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Barranquilla",
          addressRegion: "Atlántico",
          addressCountry: "CO",
        },
        alumniOf: [
          {
            "@type": "EducationalOrganization",
            name: "Institución Universitaria de Barranquilla",
          },
          {
            "@type": "EducationalOrganization",
            name: "SENA",
          },
        ],
        knowsAbout: [
          "Producción audiovisual",
          "Branding y diseño gráfico",
          "Fotografía de producto y retrato",
          "Contenido para redes sociales",
          "Adobe Photoshop",
          "Adobe Illustrator",
          "Adobe InDesign",
          "Adobe After Effects",
          "Adobe Premiere Pro",
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": serviceId,
        name: SITE.name,
        description: SITE.description,
        email: CONTACT.emailHref,
        telephone: CONTACT.phone,
        ...(origin ? { url: origin } : {}),
        sameAs,
        founder: { "@id": personId },
        areaServed: [
          { "@type": "City", name: "Barranquilla" },
          { "@type": "Country", name: "Colombia" },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Servicios creativos",
          itemListElement: SERVICES.map((service, index) => ({
            "@type": "Offer",
            position: index + 1,
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.description,
              serviceType: service.tags,
            },
          })),
        },
      },
    ],
  };
}
