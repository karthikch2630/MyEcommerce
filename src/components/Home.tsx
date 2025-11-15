import type { FC } from "react";
import Slider from "../components/Slider";
import OurCollection from "../components/OurCollection";
import BestSellers from "../components/BestSellers";
import ProductShow from "../components/ProductShow";
import Testimonials from "../components/Testimonials";

const Home: FC = () => {
  return (
    <div>
      <Slider />
      <OurCollection />
      <BestSellers />
      <ProductShow />
      <Testimonials />
    </div>
  );
};

export default Home;
