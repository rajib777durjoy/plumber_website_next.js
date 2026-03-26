import divider from "daisyui/components/divider";
import Banner from "./Components/Banner/page";
import Headline from "./Components/HeadlinePage/Headline";
import Service from "./Service/page";
import Contact from "./Components/Contact/page";
import ReviewPage from "./Components/Review/page";



export default function Home() {
  return (
    <div>
        <Banner></Banner>
        <Headline></Headline>
        <Service></Service>
        <Contact></Contact>
        <ReviewPage></ReviewPage>
    </div>
  );
}
