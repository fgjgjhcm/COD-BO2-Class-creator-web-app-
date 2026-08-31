import { SITE_URL } from "@/lib/site";

export type BreadcrumbCrumb = { label: string; href?: string };

/** BreadcrumbList JSON-LD for content pages. */
export function breadcrumbJsonLd(crumbs: BreadcrumbCrumb[]) {
  const items = [
    { label: "Home", href: "/" },
    ...crumbs,
  ];

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.label,
      ...(crumb.href
        ? { item: crumb.href.startsWith("http") ? crumb.href : `${SITE_URL}${crumb.href}` }
        : {}),
    })),
  };
}
