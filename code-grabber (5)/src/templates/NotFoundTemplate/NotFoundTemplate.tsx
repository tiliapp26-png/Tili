import "./NotFoundTemplate.module.css"
import NotFound from "./sections/NotFound"
import Header from "../../reusable_sections/Header";
import Footer from "../../reusable_sections/Footer";


export default function NotFoundTemplatePage() {

  return (
    <div>
      <Header />
      <NotFound />
      <Footer />
    </div>
  )
}
