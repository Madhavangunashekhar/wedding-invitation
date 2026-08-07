import {
  weddingStructuredData,
} from "@/lib/structured-data";

export default function WeddingStructuredData() {
  const jsonLd =
    JSON.stringify(
      weddingStructuredData
    ).replace(
      /</g,
      "\\u003c"
    );

  return (
    <script
      id="wedding-structured-data"
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: jsonLd,
      }}
    />
  );
}