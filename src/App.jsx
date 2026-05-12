import Authpage from "./pages/Authpage"
import "./App.css";
import Gallery from "./pages/GalleryPage";
import { BrowserRouter,Routes,Route } from "react-router-dom";


export default function App() {

  return (
    <>
      
      <BrowserRouter>
      
      <Routes>
        <Route element={<Authpage/>}/>
        <Route path="/Gallery" element={<Gallery/>}/>
      </Routes>
      </BrowserRouter>
    </>
  )
}


