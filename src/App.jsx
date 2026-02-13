import { BrowserRouter, Routes, Route } from "react-router-dom";
import MenuPage from "./pages/MenuPage";
import Home from "./pages/Home";
import JeeMaster from "./pages/JeeMaster";
import Restaurant from "./pages/Restaurant";
import Grocery from "./pages/grocery";

function App() {
  return (  
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/task1" element={<JeeMaster />} />
        <Route path="/task2" element={<Restaurant />} />
        <Route path="/task3" element={<Grocery />} />
         <Route path="/menu" element={<MenuPage />} />  
      </Routes>
    </BrowserRouter>
  );
}

export default App;
