import "./gallery.css"
import { IMAGES } from "./images"
import FlipCard from "./FlipCard"
import "./LadymidnightGallery.css"

export default function Gallery({user, onSignOut}){
    return(
        <div className="gallery">
            <div className="header">
                <div className="header-left">
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtMpLtqNCnCI4CkBn-4RPvLkjarDRtDkfIXw&s" alt="" />
                    <h3><i>Lady Midnight</i></h3>
                </div>
                <div className="header-right">
                    <button className="signout-btn" onClick={onSignOut}>SignOut</button>
                </div>
            </div>

            <div className="main">
                <div className="grid">
                    {IMAGES.map((item, i)=> (
                        <FlipCard key={i} item={item}/>
                    ))}
                </div>
            </div>
        </div>
    )
}


