import { Banner } from "./Banner";
import "./styles.css";

const images = [
  "/carouselImages/10.svg",
  "/carouselImages/scr2.svg",
    "/carouselImages/scr3.svg",
  "/carouselImages/scr4.svg",
    "/carouselImages/scr5.svg",
  "/carouselImages/14.svg",
    "/carouselImages/12.svg",
  "/carouselImages/scr8.svg",
    // "../../public/carouselImages/scr3.svg",
    //   "../../public/carouselImages/scr4.svg",
    //     "../../public/carouselImages/scr5.svg",
    //       "../../public/carouselImages/scr6.svg",
    //         "../../public/carouselImages/scr7.svg",
    //           "../../public/carouselImages/scr8.svg",

].map((image) => ({
  id: crypto.randomUUID(),
  image
}));

export default function CarouselComponent() {
  return (
    <div className="App">

      <Banner images={images} speed={33000} />
    </div>
  );
}
