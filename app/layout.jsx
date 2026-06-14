import "./globals.css";

export const metadata = {
  title: "Saikat Dey | Senior Software Engineer — React, Node.js, TypeScript | Dubai UAE",
  description:
    "Saikat Dey is a Senior Full-Stack Software Engineer based in Dubai, UAE with 6+ years of experience in React.js, TypeScript, Node.js, NestJS, and cloud-native architectures. Currently at Emirates NBD. Open to senior engineering opportunities.",
  keywords: [
    "Saikat Dey", "Software Engineer Dubai", "Full Stack Developer UAE",
    "React.js Developer Dubai", "Node.js Engineer Dubai", "TypeScript Developer",
    "NestJS Developer", "Senior Software Engineer Dubai", "Full Stack Engineer UAE",
    "Frontend Developer Dubai", "Backend Engineer UAE", "JavaScript Developer Dubai",
    "Next.js Developer", "Hire Software Engineer Dubai", "Software Developer UAE",
    "React Developer", "Node Developer", "Cloud Engineer Dubai", "FinTech Engineer",
    "Banking Software Engineer", "Emirates NBD Engineer", "Remote Software Engineer",
  ].join(", "),
  authors: [{ name: "Saikat Dey", url: "https://linkedin.com/in/iamsaikat" }],
  creator: "Saikat Dey",
  openGraph: {
    type: "website",
    title: "Saikat Dey | Senior Software Engineer — Dubai, UAE",
    description:
      "Senior Full-Stack Engineer with 6+ years in React.js, TypeScript, Node.js & NestJS. Currently at Emirates NBD, Dubai. Best Project & GEM Award winner 2025.",
    url: "https://saikatdey.dev",
    siteName: "Saikat Dey Portfolio",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Saikat Dey — Senior Software Engineer" }],
    locale: "en_AE",
  },
  twitter: {
    card: "summary_large_image",
    title: "Saikat Dey | Senior Software Engineer Dubai",
    description: "Senior Full-Stack Engineer — React, Node.js, TypeScript, NestJS. Based in Dubai, UAE.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" },
  },
  alternates: { canonical: "https://saikatdey.dev" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        {/* Structured Data — JSON-LD for Google rich results */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Saikat Dey",
              jobTitle: "Senior Software Engineer",
              url: "https://saikatdey.dev",
              sameAs: [
                "https://linkedin.com/in/iamsaikat",
                "https://github.com/deysaikat04",
              ],
              email: "dsaikat378@gmail.com",
              telephone: "+971-0585482190",
              address: { "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE" },
              knowsAbout: [
                "React.js", "Node.js", "TypeScript", "NestJS", "Next.js",
                "Microservices", "PostgreSQL", "Azure", "AWS", "Full Stack Development",
              ],
              worksFor: { "@type": "Organization", name: "Emirates NBD" },
              alumniOf: { "@type": "EducationalOrganization", name: "Heritage Institute of Technology" },
            }),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
