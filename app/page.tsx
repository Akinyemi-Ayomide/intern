import CardBody from "./component/CardBody";
import Gallery from "./component/Gallery";
import NavBar from "./component/NavBar";
import Slider from "./component/Slider";

export default function Home() {
  return (
    <div>
      <NavBar />
      <Slider />
      <CardBody />
      <Gallery />
    </div>
  );
}
