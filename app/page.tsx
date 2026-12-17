import HomePage from "../components/home/home-page";

const restaurant = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Warung Sumatra",
  telephone: "+48 699 797 030",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Osiedle Bolesława Chrobrego 10",
    postalCode: "60-681",
    addressLocality: "Poznań",
    addressCountry: "PL",
  },
  servesCuisine: "Kuchnia indonezyjska",
  sameAs: [
    "https://www.instagram.com/warung_sumatra_since__2014_",
    "https://www.facebook.com/WarungSumatraPoznan",
  ],
};

export default function HomeRoute() {
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurant).replace(/</g, "\\u003c") }} /><HomePage /></>;
}
