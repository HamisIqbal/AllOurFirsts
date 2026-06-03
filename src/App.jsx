import { useRoute } from "./useRoute";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Story from "./pages/Story";
import Contact from "./pages/Contact";
import Product from "./pages/Product";

// Maps each address (#/shop, #/story, …) to the page that should be shown.
const routes = {
  "/": Home,
  "/shop": Shop,
  "/story": Story,
  "/contact": Contact,
};

export default function App() {
  const route = useRoute();

  // Product pages have a changing id, e.g. "#/product/3"
  let content;
  if (route.startsWith("/product/")) {
    content = <Product id={route.slice("/product/".length)} />;
  } else {
    const Page = routes[route] || Home;
    content = <Page />;
  }

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-cream">
      <Navbar route={route} />
      <main className="flex-1">{content}</main>
      <Footer />
    </div>
  );
}
