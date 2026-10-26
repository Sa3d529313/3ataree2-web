import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import SignatureDrinks from "@/components/SignatureDrinks";
import Strap from "@/components/Strap";
import Story from "@/components/Story";
import DayOnTheRoad from "@/components/DayOnTheRoad";
import InstaStrip from "@/components/InstaStrip";
import Visit from "@/components/Visit";
import Footer from "@/components/Footer";

// the bar (on teal) → sand → cream → sand → deep teal → cream → sand → teal
export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Categories />
        {/* the cup's sleeve, laid across the seam between the menu and the best sellers */}
        <Strap />
        <SignatureDrinks />
        <Story />
        <DayOnTheRoad />
        <InstaStrip />
        <Visit />
      </main>
      <Footer />
    </>
  );
}
