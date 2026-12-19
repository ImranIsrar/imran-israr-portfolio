import { BackToTop, SiteFooter, SiteHeader, getNavigation } from "@/features/site-layout";
import { Hero } from "@/features/hero";
import { About } from "@/features/about";
import { Experience } from "@/features/experience";
import { Services } from "@/features/services";
import { Portfolio } from "@/features/portfolio";
export default async function Home() {
  const { headerLinks, footerLinks } = await getNavigation();
  return (
    <>
      <SiteHeader links={headerLinks} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Services />
        <Portfolio />
      </main>
      <SiteFooter links={footerLinks} />
      <BackToTop />
    </>
  );
}
