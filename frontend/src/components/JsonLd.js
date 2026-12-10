/**
 * Renders schema.org structured data. `<` is escaped so content can never
 * close the script tag (see the Next.js JSON-LD guide).
 */
export default function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
