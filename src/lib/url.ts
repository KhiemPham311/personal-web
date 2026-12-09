// Prefixes internal paths with the configured base path,
// so the site works both on a custom domain and on username.github.io/repo.
export function u(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  if (/^(https?:|mailto:|#)/.test(path)) return path;
  return `${base}${path.startsWith("/") ? path : `/${path}`}` || "/";
}

export const site = {
  name: "Pham Gia Khiem",
  email: "pham.giakhiem311@gmail.com",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/_phamgiakhiem_/" },
    { label: "YouTube", href: "https://www.youtube.com/@MadebyKhiem" },
    { label: "Facebook", href: "https://www.facebook.com/michal.pham.378" },
  ],
  nav: [
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
  ],
};
