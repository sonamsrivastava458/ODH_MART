import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";


import "./index.css";

import App from "./App.jsx";
import FashionCollectionPage from "./pages/FashionCollectionPage.jsx";
import ElectronicsCollectionPage from "./pages/ElectronicsCollectionPage";
import CookwareDiningPage from "./pages/CookwareDiningPage";
import StationeryCollectionPage from "./pages/StationeryCollectionPage.jsx";
import HomeEssentialsPage from "./pages/HomeEssentialsPage.jsx";
import BeautyCarePage from "./pages/BeautyCarePage.jsx";
import ElectronicsDealsPage from "./pages/ElectronicsDealsPage";
import FashionAccessoriesPage from "./pages/FashionAccessoriesPage";
import KidsFashionPage from "./pages/KidsFashionPage";
import MensEthnicPage from "./pages/MensEthnicPage";
import WomensFashionPage from "./pages/WomensFashionPage.jsx";
import GadgetsPage from "./pages/GadgetsPage.jsx";
import WatchesPage from "./pages/WatchesPage.jsx";


import EthnicWearPage from "./pages/EthnicWearPage";
import WesternDressesPage from "./pages/WesternDressesPage";
import MenswearPage from "./pages/MenswearPage";
import FootwearPage from "./pages/FootwearPage";
import HomeDecorPage from "./pages/HomeDecorPage";
import BeautyPage from "./pages/BeautyPage";
import AccessoriesPage from "./pages/AccessoriesPage";
import GroceryPage from "./pages/GroceryPage";
import ShopPage from "./pages/ShopPage";
import DealsPage from "./pages/DealsPage";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>

        {/* Home Page */}
        <Route path="/" element={<App />} />

        {/* Fashion Collection Page */}
        <Route
          path="/fashion"
          element={<FashionCollectionPage />}
        />

<Route
path="/electronics"
element={<ElectronicsCollectionPage />}
/>
<Route
path="/cookware-dining"
element={<CookwareDiningPage />}
/>
<Route
path="/stationery"
element={<StationeryCollectionPage />}
/>
<Route
path="/home-essentials"
element={<HomeEssentialsPage />}
/>

<Route
path="/beauty-care"
element={<BeautyCarePage />}
/>
<Route path="/electronics-deals" element={<ElectronicsDealsPage />} />

<Route path="/fashion-accessories" element={<FashionAccessoriesPage />} />

<Route path="/kids-fashion" element={<KidsFashionPage />} />

<Route path="/mens-ethnic" element={<MensEthnicPage />} />
<Route
  path="/womens-fashion"
  element={<WomensFashionPage />}
/>
<Route
  path="/gadgets"
  element={<GadgetsPage />}
/>
<Route
  path="/watches"
  element={<WatchesPage />}
/>

<Route path="/ethnic-wear" element={<EthnicWearPage />} />
<Route path="/western-dresses" element={<WesternDressesPage />} />
<Route path="/menswear" element={<MenswearPage />} />
<Route path="/footwear" element={<FootwearPage />} />
<Route path="/home-decor" element={<HomeDecorPage />} />
<Route path="/beauty" element={<BeautyPage />} />
<Route path="/accessories" element={<AccessoriesPage />} />
<Route path="/grocery" element={<GroceryPage />} />
<Route path="/shop" element={<ShopPage />} />
<Route path="/deals" element={<DealsPage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);