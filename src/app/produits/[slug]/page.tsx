import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductView } from "@/components/ProductView";
import { getProduct, products } from "@/data/products";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.description.fr,
    alternates: { canonical: `/produits/${p.slug}` },
    openGraph: { title: `${p.name} | MAYELIA TECHNOLOGIES`, description: p.tagline.fr, images: [{ url: p.icon }] },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!getProduct(slug)) notFound();
  return <ProductView key={slug} slug={slug} />;
}
