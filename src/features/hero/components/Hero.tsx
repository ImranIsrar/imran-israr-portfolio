import { getHeroSlides } from "../services/getHeroSlides";
import { HeroSlider } from "./HeroSlider";

/** Server component: fetches slides from the feature service, renders the slider. */
export async function Hero() {
  const slides = await getHeroSlides();
  return <HeroSlider slides={slides} />;
}
