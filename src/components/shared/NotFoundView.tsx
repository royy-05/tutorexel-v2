"use client";

import { usePathname } from "next/navigation";
import RegionLink from "@/components/shared/RegionLink";
import { getRegionFromPathname, type RegionCode } from "@/utils/regionalLinks";

interface NotFoundViewProps {
  region?: RegionCode;
}

export default function NotFoundView({ region }: NotFoundViewProps) {
  const pathname = usePathname() || "/";
  const activeRegion = region || getRegionFromPathname(pathname);

  return (
    <section
      aria-labelledby="not-found-title"
      style={{
        textAlign: "center",
        padding: "148px 20px 96px",
        maxWidth: "720px",
        margin: "0 auto",
      }}
    >
      <p
        style={{
          fontSize: "14px",
          fontWeight: 600,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: "#F26B3A",
          marginBottom: "8px",
        }}
      >
        404
      </p>
      <h1
        id="not-found-title"
        style={{
          fontSize: "clamp(30px, 4vw, 44px)",
          fontWeight: 700,
          color: "#1F2937",
          marginBottom: "16px",
        }}
      >
        Page Not Found
      </h1>
      <p
        style={{
          color: "#4B5563",
          fontSize: "16px",
          lineHeight: 1.6,
          marginBottom: "32px",
        }}
      >
        Sorry, the page you are looking for does not exist or has been moved.
      </p>
      <nav
        aria-label="Helpful links"
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "12px",
        }}
      >
        <RegionLink
          href="/"
          region={activeRegion}
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "12px 24px",
            backgroundColor: "#F26B3A",
            color: "#FFFFFF",
            borderRadius: "999px",
            fontWeight: 600,
            textDecoration: "none",
          }}
        >
          Home
        </RegionLink>
        <RegionLink
          href="/blog"
          region={activeRegion}
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "12px 22px",
            backgroundColor: "#FFFFFF",
            color: "#1F2937",
            border: "1px solid #E5E7EB",
            borderRadius: "999px",
            fontWeight: 600,
            textDecoration: "none",
          }}
        >
          Blog
        </RegionLink>
        <RegionLink
          href="/subjects"
          region={activeRegion}
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "12px 22px",
            backgroundColor: "#FFFFFF",
            color: "#1F2937",
            border: "1px solid #E5E7EB",
            borderRadius: "999px",
            fontWeight: 600,
            textDecoration: "none",
          }}
        >
          Subjects
        </RegionLink>
        <RegionLink
          href="/free-assessment"
          region={activeRegion}
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "12px 22px",
            backgroundColor: "#FFFFFF",
            color: "#1F2937",
            border: "1px solid #E5E7EB",
            borderRadius: "999px",
            fontWeight: 600,
            textDecoration: "none",
          }}
        >
          Free Assessment
        </RegionLink>
      </nav>
    </section>
  );
}
