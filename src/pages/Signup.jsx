import { useState } from "react";
import { createUserWithEmailAndPassword , updateProfile } from "firebase/auth";
import { auth  } from "../firebase";


export default function Signup(){
    const [name, setName] = useState("")
    const [email , setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    //error = false (empty string)

   
    async function handleSignup() {
        console.log("Button Click")
        if(!name || !email || !password){
            return setError("Please fill in all the boxes.")
        }
        try {
            const cred = await createUserWithEmailAndPassword(auth, email, password);
            console.log(cred.user)
            await updateProfile(cred.user, { displayName: name });
            //await cred.user.reload();

            //console.log("Auth.current",auth.currentUser.displayName); 
            console.log( cred.user.displayName)

        } catch (e) {
            console.log(e.message)
            setError(e.message);
        }
    }

    return(
        <>
        {error && <p style={{color: "red"}}>{error}</p>}
        <div className="input-box">
            <label>Name</label>
            <input 
                type="text" 
                placeholder="Enter your name" 
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <label>Email</label>
            <input 
                type="email" 
                placeholder="Enter your email"
                value={email}
                onChange={(e)=> setEmail(e.target.value)}
            />

            <label>Password</label>
            <input 
                type="password" 
                placeholder="Enter your password"
                value={password}
                onChange={(e)=> setPassword(e.target.value)}
            />
        
            <button onClick={handleSignup}>Create</button>
        </div>

        
        </>
    )
}