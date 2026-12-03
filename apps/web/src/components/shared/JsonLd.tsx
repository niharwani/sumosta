export default function JsonLd({ id, data }: { id: string; data: Record<string, any> | Record<string, any>[] }) {
  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
