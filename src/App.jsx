import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Categories from "./components/Categories";
import BannerCarousel from "./components/BannerCarousel";
import DealsSection from "./components/DealsSection";
import PromoBanners from "./components/PromoBanners";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Categories />
              <BannerCarousel />
              <DealsSection />
              <PromoBanners />
            </>
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
