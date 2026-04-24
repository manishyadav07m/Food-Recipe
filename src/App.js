import './App.css';
import {BrowserRouter,Routes,Route} from "react-router-dom";
import { Home, MealDetails, Error, Category } from "./pages/index";
import FavoritesPage from "./pages/FavoritesPage/FavoritesPage";
import Header from "./components/Header/Header";
import Sidebar from "./components/Sidebar/Sidebar";
import Footer from "./components/Footer/Footer";


function App() {
  return (
    <BrowserRouter>
      <Header />
      <Sidebar />
      
      <Routes>
        <Route path = "/" element = {<Home />} />
        <Route path = "/meal/:id" element = {<MealDetails />} />
        <Route path = "/meal/category/:name" element = {<Category />} />
        <Route path = "/favorites" element = {<FavoritesPage />} />
        <Route path  = "*" element = {<Error />} />
      </Routes>
      <Footer/>
    </BrowserRouter>
  );
}

export default App;
