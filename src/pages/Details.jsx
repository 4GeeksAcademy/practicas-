import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Details = () => {
    const { store, dispatch } = useGlobalReducer();
    const { type, uid } = useParams(); 

    
    const getSingleData = async () => {
        try {
            const response = await fetch(`https://www.swapi.tech/api/${type}/${uid}`);
            const data = await response.json(); 
            dispatch({ type: "load_single", payload: data.result.properties });
        } catch (error) {
            console.error("Error cargando detalle:", error);
        }
    };

    useEffect(() => {
        dispatch({ type: "clear_single" });
        getSingleData();
    }, [type, uid]);

    
    const folderName = type === "people" ? "characters" : type;
    const imgUrl = `https://raw.githubusercontent.com/dsmora/star-wars-guide/refs/heads/master/build/assets/img/${folderName}/${uid}.jpg`;

    return (
        <div className="container mt-5">
            
            
            {!store.single.name ? (
                <div className="d-flex justify-content-center">
                    <div className="spinner-border text-warning" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            ) : (
                <>
                    <div className="card mb-3 border-0 bg-transparent">
                        <div className="row g-0">
                            <div className="col-md-5 text-center">
                                <img 
                                    src={imgUrl} 
                                    className="img-fluid rounded shadow-lg" 
                                    alt={store.single.name} 
                                    style={{ maxHeight: "500px", objectFit: "cover" }}
                                    onError={(e) => {
                                        e.target.onerror = null;
                                        e.target.src = "https://placehold.co/600x800?text=No+Image";
                                    }}
                                />
                            </div>
                            <div className="col-md-7 text-center text-md-start p-4">
                                <h1 className="display-4 fw-bold">{store.single.name}</h1>
                                <p className="lead mt-4">
                                    Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, 
                                    totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. 
                                    Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.
                                </p>
                            </div>
                        </div>
                    </div>

                    
                    <hr className="border border-danger border-2 opacity-75 my-4" />

                    
                    <div className="row text-danger text-center fw-bold">
                        <div className="col-md-2 col-4 mb-3">
                            <span className="d-block text-dark small">Name</span>
                            {store.single.name}
                        </div>
                        <div className="col-md-2 col-4 mb-3">
                            <span className="d-block text-dark small">Birth Year</span>
                            {store.single.birth_year || "N/A"}
                        </div>
                        <div className="col-md-2 col-4 mb-3">
                            <span className="d-block text-dark small">Gender</span>
                            {store.single.gender || "N/A"}
                        </div>
                        <div className="col-md-2 col-4 mb-3">
                            <span className="d-block text-dark small">Height</span>
                            {store.single.height || "N/A"}
                        </div>
                        <div className="col-md-2 col-4 mb-3">
                            <span className="d-block text-dark small">Skin Color</span>
                            {store.single.skin_color || "N/A"}
                        </div>
                        <div className="col-md-2 col-4 mb-3">
                            <span className="d-block text-dark small">Eye Color</span>
                            {store.single.eye_color || "N/A"}
                        </div>
                    </div>

                    
                    <div className="text-center mt-5 mb-5">
                        <Link to="/">
                            <button className="btn btn-dark btn-lg">Back to Home</button>
                        </Link>
                    </div>
                </>
            )}
        </div>
    );
};