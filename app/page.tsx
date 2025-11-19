import SiteNavbar from "@/components/site-navbar"
import Hero from "@/components/hero"
import FeaturedHeader from "@/components/featured-header"
import MobileHome from "@/components/mobile-home"
import DesktopProducts from "@/components/desktop-products"

export default function Page() {
  return (
    <main>
      {/* Mobile-only layout */}
      <div className="md:hidden">
        <MobileHome />
      </div>

      {/* Desktop layout */}
      <div className="hidden md:block">
        <SiteNavbar />
        <Hero />
        <FeaturedHeader />
        <DesktopProducts />
      </div>
    </main>
  )
}
