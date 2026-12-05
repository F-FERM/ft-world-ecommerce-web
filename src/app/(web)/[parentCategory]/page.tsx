import { Suspense } from "react";
import { CategoryBannerSkeleton } from "@/src/components/common/category/CategoryBanner";
import CategoryPageView from "@/src/components/common/category/CategoryPageView";
import { ProductListingSkeleton } from "@/src/components/common/ProductListing";
import FeaturesStrip from "@/src/components/common/home/Features";

interface Props {
  params: Promise<{ parentCategory: string }>;
  searchParams: Promise<{ page?: string }>;
}

async function TopLevelCategory({ params, searchParams }: Props) {
  const { parentCategory } = await params;
  const { page } = await searchParams;

  return (
    <CategoryPageView
      category={parentCategory}
      basePath={`/${parentCategory}`}
      page={page}
    />
  );
}

export default function ParentCategoryPage(props: Props) {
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
        <TopLevelCategory {...props} />
      </Suspense>
      <FeaturesStrip />
    </main>
  );
}
