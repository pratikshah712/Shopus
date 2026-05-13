 
import { BrowserRouter, Route, Routes } from "react-router-dom";
import HomePage from "./pages/Home"; 
import ProductSideBarPage from "./pages/Product_sidebar";
import DetailPage from "./pages/Detail";
import AboutPage from "./pages/About";
 
import UserDashBoardPage from "./pages/User_dashboard";
import ContactPage from "./pages/Contact";
import SellerSideBar from "./pages/seller_sidebar";
import ProductDetailPage from "./pages/Product_detail";
 

function App() {
  return (
    <> 
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/product_side_bar/:id" element={<ProductSideBarPage/>} />
          <Route path="/product_side_bar" element={<ProductSideBarPage/>} />
          <Route path="/detail" element={<DetailPage/>} />
          <Route path="/about-us" element={<AboutPage/>} />
           <Route path="/user-dashboard" element={<UserDashBoardPage/>} />
          <Route path="/contact-us" element={<ContactPage/>} />
          <Route path="/seller-sidebar/:id" element={<SellerSideBar/>} />
          <Route path="/product-detail-page/:item" element={<ProductDetailPage/>} />
        
          <Route path="*" element={ <h1>404 Page Not Found</h1>} />
         </Routes>
      </BrowserRouter>
       
    </>
  );
}

export default App;
