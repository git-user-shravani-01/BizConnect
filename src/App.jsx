import "./App.css";

import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import SearchSection from "./components/SearchSection/SearchSection";
import Stats from "./components/Stats/Stats";
import Categories from "./components/Categories/Categories";
import FeaturedBusinesses from "./components/FeaturedBusinesses/FeaturedBusinesses";
import RecentlyUpdated from "./components/RecentlyUpdated/RecentlyUpdated";
import PopularServices from "./components/PopularServices/PopularServices";
import TrendingProducts from "./components/TrendingProducts/TrendingProducts";
import PopularCities from "./components/Cities/PopularCities";
import BusinessBanner from "./BusinessBanner/BusinessBanner";
import Cart from "./components/Cart/Cart";
import Footer from "./components/Footer/Footer";
function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <SearchSection />
      <Stats />
      <Categories />
      <FeaturedBusinesses />
      <RecentlyUpdated />
      <PopularServices />
      <TrendingProducts />
      <PopularCities />
      <BusinessBanner />
      <Cart />
      <Footer />
    </>
  );
}

export default App;
