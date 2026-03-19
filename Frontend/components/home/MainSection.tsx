import Container from "../shared/Container"
import SidebarCategories from "./SidebarCategories"
import HeroSection from "./HeroSection"
import HeroRightPanel from "./HeroRightPanel"

export default function MainSection() {

  return (

    <section className="mt-6">

      <Container>

        {/* Main hero container */}

        <div className="grid grid-cols-12 border border-gray-200 rounded-lg overflow-hidden bg-white">

          {/* Left Sidebar */}

          <div className="col-span-2 border-r border-gray-200">
            <SidebarCategories />
          </div>

          {/* Hero Section */}

          <div className="col-span-7 border-r border-gray-200">
            <HeroSection />
          </div>

          {/* Right Panel */}

          <div className="col-span-3">
            <HeroRightPanel />
          </div>

        </div>

      </Container>

    </section>

  )
}