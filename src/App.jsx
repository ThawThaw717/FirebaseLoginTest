import Authpage from "./pages/Authpage"
import Gallery from "./pages/GalleryPage";
import "./App.css";
import { BrowserRouter,Routes,Route,Navigate } from "react-router-dom";
import { useState,useEffect } from "react";
import { auth } from "./firebase";
import { onAuthStateChanged,signOut } from "firebase/auth";

export default function App() {
  const [user,setUser] = useState(null)

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser)=>{
      setUser(currentUser)
      console.log(currentUser)
    } )
    return ()=>unsub()
  }, []);

  const handleSignOut = async () => {
    await signOut(auth);
    setUser(null);
  }

  return (
    <>
      <BrowserRouter>  
      <Routes>
        <Route 
          path="/login" 
          element={user? <Navigate to="/"/>:<Authpage onUserLogin={setUser}/>}
          
        />
        <Route 
          path="/" 
          element={user ? <Gallery user={user} onSignOut={handleSignOut}/> : <Navigate to="/login"/>}  
        />
      </Routes>
      </BrowserRouter>
    </>
  )
}


