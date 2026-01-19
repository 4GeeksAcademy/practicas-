import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer"; // Importamos el hook

export const Navbar = () => {
    const { store, dispatch } = useGlobalReducer();

    return (
        <nav className="navbar navbar-dark bg-dark mb-3 px-4">
            <div className="container">
                <Link to="/">
                    <img 
                        src="https://imgs.search.brave.com/rJu8MQMT53pVQmxzYcSRZevEvl2RcdwVkJDBCPXNFzI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/ZnJlZXBuZ2xvZ29z/LmNvbS91cGxvYWRz/L3N0YXItd2Fycy1s/b2dvLXBuZy0xMC5w/bmc" 
                        alt="Star Wars" 
                        style={{ height: "60px" }} 
                    />
                </Link>
                
                <div className="ml-auto">
                    <div className="dropdown">
                        <button 
                            className="btn btn-primary dropdown-toggle" 
                            type="button" 
                            id="dropdownMenuButton1" 
                            data-bs-toggle="dropdown" 
                            aria-expanded="false"
                        >
                            Favorites 
                            <span className="badge bg-secondary ms-2">{store.favorites.length}</span>
                        </button>
                        
                        <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="dropdownMenuButton1">
                            
                            {store.favorites.length === 0 ? (
                                <li className="dropdown-item text-center">(Empty)</li>
                            ) : (
                                store.favorites.map((fav, index) => (
                                    <li key={index} className="d-flex justify-content-between align-items-center dropdown-item" style={{ minWidth: "200px" }}>
                                        <Link to={`/details/${fav.type}/${fav.uid}`} className="text-decoration-none text-dark">
                                            {fav.name}
                                        </Link>
                                        <span 
                                            className="text-danger cursor-pointer" 
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                dispatch({ type: "delete_favorite", payload: fav.name });
                                            }}
                                        >
                                            <i className="fa-solid fa-trash"></i>
                                        </span>
                                    </li>
                                ))
                            )}

                        </ul>
                    </div>
                </div>
            </div>
        </nav>
    );
};