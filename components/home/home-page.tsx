import { SiteFooter } from "../layout/site-footer";
import { SiteHeader } from "../layout/site-header";
import { QuickNav } from "../navigation/quick-nav";
import { FeaturedDishSection } from "./featured-dish-section";
import { HomeHero } from "./home-hero";
import { MenuCallout } from "./menu-callout";
import { StorySection } from "./story-section";
import { RitualSection } from "./ritual-section";
import { VisitSection } from "./visit-section";

export default function HomePage() {
  return <><SiteHeader /><main id="main-content" className="isolate"><HomeHero /><StorySection /><FeaturedDishSection /><RitualSection /><MenuCallout /><VisitSection /></main><SiteFooter /><QuickNav /></>;
}
