import type { ImageMetadata } from "astro";
import instagramPfp from "@/assets/socials-images/instagram/pfp.avif";
import instagram1 from "@/assets/socials-images/instagram/post-1.avif";
import instagram2 from "@/assets/socials-images/instagram/post-2.avif";
import instagram3 from "@/assets/socials-images/instagram/post-3.avif";
import instagram4 from "@/assets/socials-images/instagram/post-4.avif";
import instagram5 from "@/assets/socials-images/instagram/post-5.avif";
import instagram6 from "@/assets/socials-images/instagram/post-6.avif";
import tiktokPfp from "@/assets/socials-images/tiktok/pfp.avif";
import tiktok1 from "@/assets/socials-images/tiktok/post-1.avif";
import tiktok2 from "@/assets/socials-images/tiktok/post-2.avif";
import tiktok3 from "@/assets/socials-images/tiktok/post-3.avif";
import tiktok4 from "@/assets/socials-images/tiktok/post-4.avif";

export type SocialPostKind = "video" | "reel" | "post";

export type SocialPost = {
  src: ImageMetadata;
  kind: SocialPostKind;
};

export type SocialProfileData = {
  platform: "tiktok" | "instagram";
  label: string;
  handle: string;
  subtitle: string;
  href: string;
  avatar: ImageMetadata;
  posts: SocialPost[];
};

export const SOCIAL_PROFILES: Record<
  "tiktok" | "instagram",
  SocialProfileData
> = {
  tiktok: {
    platform: "tiktok",
    label: "Perfil de TikTok @nat_vsf",
    handle: "nat_vsf",
    subtitle: "292 seguidores · 14.8K likes",
    href: "https://www.tiktok.com/@nat_vsf",
    avatar: tiktokPfp,
    posts: [
      { src: tiktok1, kind: "video" },
      { src: tiktok2, kind: "video" },
      { src: tiktok3, kind: "video" },
      { src: tiktok4, kind: "video" },
    ],
  },
  instagram: {
    platform: "instagram",
    label: "Perfil de Instagram @nat_sf01",
    handle: "nat_sf01",
    subtitle: "Instagram",
    href: "https://www.instagram.com/nat_sf01/",
    avatar: instagramPfp,
    posts: [
      { src: instagram1, kind: "reel" },
      { src: instagram2, kind: "reel" },
      { src: instagram3, kind: "post" },
      { src: instagram4, kind: "reel" },
      { src: instagram5, kind: "post" },
      { src: instagram6, kind: "reel" },
    ],
  },
};
