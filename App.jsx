import "./index.css";
import Navbar from "./componants/Navbar";
import Toast from "./componants/Toast";
import Shop from "./pages/Shop";
import Cart from "./pages/Cart";
import Favorites from "./pages/Favorites";
import StoreProvider, { useStore } from "./context/StoreContext";
import Footer from "./componants/Footer";

function Main() {
  const { view } = useStore();
  if (view === "cart") return <Cart />;
  if (view === "favorites") return <Favorites />;
  return <Shop />;
}

export default function App() {
  return (
    <StoreProvider>
      <Navbar />
      <Main />
      <Toast />
      <Footer />
    </StoreProvider>
  );
}