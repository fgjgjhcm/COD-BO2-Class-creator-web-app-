import Link from "next/link";
import { breadcrumbJsonLd, type BreadcrumbCrumb } from "@/lib/seo/breadcrumbs";

export function SeoBreadcrumbs({ crumbs }: { crumbs: BreadcrumbCrumb[] }) {
  return (
    <>
      <nav className="seo-breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        {crumbs.map((crumb) => (
          <span key={crumb.label} className="seo-breadcrumb-item">
            <span aria-hidden="true">/</span>
            {crumb.href ? (
              <Link href={crumb.href}>{crumb.label}</Link>
            ) : (
              <span>{crumb.label}</span>
            )}
          </span>
        ))}
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd(crumbs)),
        }}
      />
    </>
  );
}
