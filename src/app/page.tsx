import Image from "next/image";
import styles from "./page.module.css";
import { Container, Row, Col } from "reactstrap";
import TopBar from "@/components/Topbar/topbar";
import HomePage from "@/components/Home/home";
import About from "@/components/About/about";
import Services from "@/components/Services/service";
import ProductPreview from "@/components/Products/products";
import Contact from "@/components/Contact/contact";
import Footer from "@/components/Footer/footer";

export default function Home() {
  return (
      <div className="min-vh-100 bg-light" style={{ margin: 0, padding: 0}}>
        <TopBar/>
        <HomePage/>
        <About/>
        <Services/>
        <ProductPreview/>
        <Contact/>
        <Footer/>
      </div>
  );
}
