import TopBar from "@/components/Topbar/topbar";
import HomePage from "@/components/Home/home";
import About from "@/components/About/about";
import Services from "@/components/Services/service";
import ProductPreview from "@/components/Products/products";
import Contact from "@/components/Contact/contact";
import Footer from "@/components/Footer/footer";
import Sponser from "@/components/Sponcer/sponcer";
import Whatsapp from "@/components/Whatsapp/whatsapp";

export default function Home() {
  return (
      <div className="min-vh-100 bg-light" style={{ margin: 0, padding: 0}}>
        <TopBar/>
        <HomePage/>
        <About/>
        <Services/>
        <ProductPreview/>
        <Sponser/>
        <Whatsapp/>
        <Contact/>
        <Footer/>
      </div>
  );
}
