import "./globals.css";
import type { Metadata } from "next";
import Script from "next/script";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileCta from "@/components/MobileCta";
import { Json } from "@/components/ui";
import { SITE, AREAS } from "@/lib/site";
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "DJ for Hire Ottawa | Professional DJ Rentals & Event DJs", template: `%s | ${SITE.name}` },
  description: "Looking to rent a DJ in Ottawa? Book professional DJs for weddings, corporate events, birthdays and private parties. Meet DJ Warner and request your free quote today.",
  openGraph: { type: "website", siteName: SITE.name, locale: "en_CA" }, twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};
export default function Root({ children }: { children: React.ReactNode }) {
  const biz = { "@context": "https://schema.org", "@type": "EntertainmentBusiness", name: SITE.name, url: SITE.url, areaServed: AREAS.map(a => ({ "@type": "City", name: a.name })), ...(SITE.phone && { telephone: SITE.phone }), ...(SITE.email && { email: SITE.email }) };
  return (
    <html lang="en-CA" data-scroll-behavior="smooth" suppressHydrationWarning><body>
      {SITE.gtm && <Script id="gtm" strategy="afterInteractive">{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':Date.now(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${SITE.gtm}');`}</Script>}
      {SITE.ga4 && <><Script src={`https://www.googletagmanager.com/gtag/js?id=${SITE.ga4}`} strategy="afterInteractive" /><Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${SITE.ga4}');`}</Script></>}
      <Json d={biz} /><Json d={{ "@context": "https://schema.org", "@type": "WebSite", name: SITE.name, url: SITE.url }} />
      <Header /><main>{children}</main><Footer /><MobileCta phone={SITE.phone || undefined} />
    </body></html>
  );
}
