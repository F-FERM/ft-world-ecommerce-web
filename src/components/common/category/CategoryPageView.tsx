import { notFound } from "next/navigation";
import CategoryBanner from "@/src/components/common/category/CategoryBanner";
import ProductListing from "@/src/components/common/ProductListing";
import { getCategoryProducts, mapApiProduct } from "@/src/api/categoryproduct";

interface CategoryPageViewProps {
  parentCategory?: string;
  category: string;
  basePath: string;
  page?: string;
}

/** Shared category listing view used by both `/{category}` and `/{parent}/{category}` routes. */
export default async function CategoryPageView({
  parentCategory,
  category,
  basePath,
  page,
}: CategoryPageViewProps) {
  const pageNumber = Math.max(1, Number(page) || 1);

  let data;
  try {
    data = await getCategoryProducts(category, pageNumber);
  } catch {
    notFound();
  }

  return (
    <>
      <CategoryBanner
        parentCategory={parentCategory}
        category={category}
        title={data.category.name}
        image={data.category.imageUrl}
      />
      <ProductListing
        products={data.products.map(mapApiProduct)}
        priceRange={data.filters.priceRange}
        pagination={data.pagination}
        basePath={basePath}
      />
    </>
  );
}

