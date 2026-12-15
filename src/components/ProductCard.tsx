import Image from "next/image";
import Link from "next/link";
import { BrandBadge } from "@/components/Brand";
import { ColourSwatches } from "@/components/ColourSwatches";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { type Category, type Product, formatPrice, productHref } from "@/lib/catalog";
import { site, whatsappHref } from "@/lib/site";

export function ProductCard({ category, product }: { category: Category; product: Product }) {
  const href = productHref(category, product);
  // Opens WhatsApp with the product's name and page already written, so the buyer only presses send.
  const quote = whatsappHref(`Hello ${site.name}, I would like a quote for "${product.name}": ${site.url}${href}`);
  return (
    // The card is not one big link: it holds two (the product page and WhatsApp), and links can't nest.
    <div className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-safety-500 hover:shadow-lg">
      <Link href={href} className="flex flex-1 flex-col">
        <div className="relative aspect-square overflow-hidden bg-slate-50">
          {product.images[0] ? (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
              className="object-contain p-3 transition duration-500 ease-out group-hover:scale-110"
            />
          ) : null}
          {/* Bottom corner: some product photos have size labels printed along the top. */}
          <BrandBadge className="absolute bottom-2 left-2" />
        </div>
        <div className="flex flex-1 flex-col border-t border-slate-100 p-4 pb-3">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-safety-600">{category.name}</p>
          <h3 className="mt-1 line-clamp-2 text-sm font-bold text-navy-900 transition group-hover:text-safety-600">{product.name}</h3>
          <ColourSwatches product={product} size="sm" />
          <p className="mt-auto pt-3 text-base font-extrabold text-navy-800">{formatPrice(product)}</p>
          {product.moq && <p className="text-xs text-slate-500">Min. order: {product.moq}</p>}
        </div>
      </Link>
      {quote && (
        <a
          href={quote}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Get a quote for ${product.name} on WhatsApp`}
          className="mx-4 mb-4 inline-flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-3 py-2 text-sm font-bold text-white shadow-sm transition hover:brightness-95"
        >
          <WhatsAppIcon size={16} /> Get quote
        </a>
      )}
    </div>
  );
}

export function ProductGrid({ items }: { items: { category: Category; product: Product }[] }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {items.map(({ category, product }) => (
        <ProductCard key={`${category.slug}/${product.slug}`} category={category} product={product} />
      ))}
    </div>
  );
}
