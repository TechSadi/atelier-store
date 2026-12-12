import {
  CategoryIntro,
  ClientServices,
  EditorialBanner,
  FeaturedCollections,
  GiftEdit,
  HouseStory,
  NewArrivals,
  SplitFeature,
} from "@/components/home/editorial-sections";
import { Hero } from "@/components/home/hero";

export default function Home() {
  return (
    <>
      <Hero />
      <CategoryIntro />
      <NewArrivals />
      <SplitFeature />
      <EditorialBanner />
      <GiftEdit />
      <FeaturedCollections />
      <HouseStory />
      <ClientServices />
    </>
  );
}
