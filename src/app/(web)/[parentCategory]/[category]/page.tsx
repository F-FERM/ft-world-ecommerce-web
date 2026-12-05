import { Suspense } from "react";
import { CategoryBannerSkeleton } from "@/src/components/common/category/CategoryBanner";
import CategoryPageView from "@/src/components/common/category/CategoryPageView";
import { ProductListingSkeleton } from "@/src/components/common/ProductListing";
import FeaturesStrip from "@/src/components/common/home/Features";

interface Props {
  params: Promise<{ parentCategory: string; category: string }>;
  searchParams: Promise<{ page?: string }>;
}

async function SubCategory({ params, searchParams }: Props) {
  const { parentCategory, category } = await params;
  const { page } = await searchParams;

  return (
    <CategoryPageView
      parentCategory={parentCategory}
      category={category}
      basePath={`/${parentCategory}/${category}`}
      page={page}
    />
  );
}

export default function Product(props: Props) {
  return (
    <main>
      <Suspense
        fallback={
          <>
            <CategoryBannerSkeleton />
            <ProductListingSkeleton />
          </>
        }
      >
        <SubCategory {...props} />
      </Suspense>
      <FeaturesStrip />
    </main>
  );
}