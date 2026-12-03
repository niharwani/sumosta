import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { STATIC_PRODUCTS, STATIC_COMBOS } from '@/lib/content';
import JsonLd from '@/components/shared/JsonLd';
import Content from './_content';

const SITE_URL = 'https://sumosta.com';

// Slugs that exist in STATIC_PRODUCTS purely as pricing/data records for
// gifting combos but should NOT be exposed as public PDP routes. The real
// 5-Elements experience lives at /gifting/fivepack-elements.
const HIDDEN_SLUGS = new Set(['5-elements-collection', 'the-5-elements-collection']);

function buildProductJsonLd(entity: any, slug: string, isCombo: boolean) {
  const name = entity.name;
  const description =
    entity.shortDescription ||
    entity.description?.slice(0, 5000) ||
    "Raw, unprocessed honey from SUMOSTA — India's single-origin honey brand.";
  const rawImage = entity.images?.[0]?.url ?? entity.image ?? '/og-image.jpg';
  const image = rawImage.startsWith('http') ? rawImage : `${SITE_URL}${rawImage}`;
  const price = entity.price;
  const url = `${SITE_URL}/product/${slug}`;
  const inStock = (entity.stock ?? 1) > 0 && !entity.comingSoon;

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name,
    description,
    image: [image],
    sku: entity.sku ?? slug,
    brand: { '@type': 'Brand', name: 'SUMOSTA' },
    ...(isCombo ? {} : { category: entity.category?.name ?? 'Honey' }),
    offers: {
      '@type': 'Offer',
      url,
      priceCurrency: 'INR',
      price: typeof price === 'number' ? price.toFixed(2) : String(price ?? '0.00'),
      availability: inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: { '@type': 'Organization', name: 'SUMOSTA' },
      hasMerchantReturnPolicy: {
        '@type': 'MerchantReturnPolicy',
        applicableCountry: 'IN',
        returnPolicyCategory: 'https://schema.org/MerchantReturnNotPermitted',
      },
      shippingDetails: {
        '@type': 'OfferShippingDetails',
        shippingRate: {
          '@type': 'MonetaryAmount',
          value: '0',
          currency: 'INR',
        },
        shippingDestination: {
          '@type': 'DefinedRegion',
          addressCountry: 'IN',
        },
        deliveryTime: {
          '@type': 'ShippingDeliveryTime',
          handlingTime: { '@type': 'QuantitativeValue', minValue: 1, maxValue: 2, unitCode: 'DAY' },
          transitTime:  { '@type': 'QuantitativeValue', minValue: 3, maxValue: 7, unitCode: 'DAY' },
        },
      },
    },
  };
}

function buildBreadcrumbJsonLd(slug: string, name: string, isCombo: boolean) {
  const items = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    {
      '@type': 'ListItem',
      position: 2,
      name: isCombo ? 'Gifting' : 'Shop',
      item: `${SITE_URL}${isCombo ? '/gifting' : '/shop'}`,
    },
    { '@type': 'ListItem', position: 3, name, item: `${SITE_URL}/product/${slug}` },
  ];
  return { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items };
}

function buildFaqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

export function generateStaticParams() {
  // Coming-soon SKUs (e.g. Edamame flavours) are visible as cards in the Shop
  // with a "Launching Soon" overlay — they don't have a public PDP yet.
  const productSlugs = STATIC_PRODUCTS
    .filter((p) => !HIDDEN_SLUGS.has(p.slug) && !(p as any).comingSoon)
    .map((p) => ({ slug: p.slug }));
  const comboSlugs = STATIC_COMBOS.map((c) => ({ slug: c.slug }));
  return [...productSlugs, ...comboSlugs];
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  if (HIDDEN_SLUGS.has(params.slug)) {
    return {
      title: 'Product not found — SUMOSTA',
      description: 'The product you are looking for could not be found.',
      robots: { index: false, follow: false },
    };
  }

  const product = STATIC_PRODUCTS.find((p) => p.slug === params.slug);
  const combo   = !product ? STATIC_COMBOS.find((c) => c.slug === params.slug) : null;

  if (!product && !combo) {
    return {
      title: 'Product not found — SUMOSTA',
      description: 'The product you are looking for could not be found.',
    };
  }

  const name = product?.name ?? combo?.name ?? 'Product';
  const description =
    (product as any)?.shortDescription ||
    product?.description?.slice(0, 160) ||
    combo?.description?.slice(0, 160) ||
    "Raw, unprocessed honey sourced from India's wildest apiaries.";
  const image = product?.images?.[0]?.url ?? (combo as any)?.image ?? '/og-image.jpg';
  const title = `${name} — SUMOSTA`;

  return {
    title,
    description,
    alternates: { canonical: `/product/${params.slug}` },
    openGraph: {
      title,
      description,
      images: [{ url: image, alt: name }],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}

export default function Page({ params }: { params: { slug: string } }) {
  if (HIDDEN_SLUGS.has(params.slug)) {
    notFound();
  }

  const product = STATIC_PRODUCTS.find((p) => p.slug === params.slug);
  const combo   = !product ? STATIC_COMBOS.find((c) => c.slug === params.slug) : null;
  const entity  = product ?? combo;

  // Coming-soon products (Edamame flavours) have cards in the shop grid but no
  // PDP yet — keep the direct URL 404 so no half-built page ships.
  if (product && (product as any).comingSoon) {
    notFound();
  }

  return (
    <>
      {entity && (
        <>
          <JsonLd id={`ld-product-${params.slug}`} data={buildProductJsonLd(entity, params.slug, !product)} />
          <JsonLd id={`ld-breadcrumb-${params.slug}`} data={buildBreadcrumbJsonLd(params.slug, entity.name, !product)} />
          {product?.faqs && product.faqs.length > 0 && (
            <JsonLd id={`ld-faq-${params.slug}`} data={buildFaqJsonLd(product.faqs)} />
          )}
        </>
      )}
      <Content slug={params.slug} />
    </>
  );
}
