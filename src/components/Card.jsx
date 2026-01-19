import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Card = ({ item, type }) => {
    
    const { store, dispatch } = useGlobalReducer(); 

    if (!item || !item.uid) return null;

   
   
    const isFavorite = store.favorites.some(fav => fav.name === item.name);

    
    const handleFavorite = () => {
        if (isFavorite) {
            dispatch({ type: "delete_favorite", payload: item.name });
        } else {
            dispatch({ 
                type: "add_favorite", 
                payload: { name: item.name, uid: item.uid, type: type } 
            });
        }
    };

    
    const folderName = type === "people" ? "characters" : type;
    const imgUrl = `https://raw.githubusercontent.com/dsmora/star-wars-guide/refs/heads/master/build/assets/img/${folderName}/${item.uid}.jpg`;

    return (
        <div className="card my-2 mx-2 shadow-sm" style={{ minWidth: "16rem", maxWidth: "16rem", overflow: "hidden" }}>
            
            <div style={{ height: "230px" }}>
                <img 
                    src={imgUrl} 
                    className="card-img-top" 
                    alt={item.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 25%" }}
                    onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "https://placehold.co/400x250?text=No+Image";
                    }}
                />
            </div>

            <div className="card-body d-flex flex-column">
                <h5 className="card-title text-truncate">{item.name}</h5>
                <p className="card-text small text-muted">ID: {item.uid}</p>

                <div className="d-flex justify-content-between mt-auto">
                    <Link to={`/details/${type}/${item.uid}`} className="btn btn-outline-primary btn-sm">
                        Learn more!
                    </Link>
                    <button 
                        className={`btn btn-sm ${isFavorite ? "btn-warning" : "btn-outline-warning"}`}
                        onClick={handleFavorite}
                    >
                        <i className={`${isFavorite ? "fa-solid" : "fa-regular"} fa-heart`}></i>
                    </button>

                </div>
            </div>
        </div>
    );
};