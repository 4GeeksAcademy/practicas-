import useGlobalReducer from "../hooks/useGlobalReducer.jsx"; 
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Card } from "../components/Card.jsx"; 

export const Home = () => {
	const { store, dispatch } = useGlobalReducer();


	const getPeople = async () => {
		const response = await fetch("https://www.swapi.tech/api/people");
		const data = await response.json();


		dispatch({
			type: "load_people",
			payload: data.results
		});
	}


	const getPlanets = async () => {
		const response = await fetch("https://www.swapi.tech/api/planets");
		const data = await response.json();

		dispatch({
			type: "load_planets",
			payload: data.results
		});
	}


	const getStarships = async () => {
		const response = await fetch("https://www.swapi.tech/api/starships");
		const data = await response.json();

		dispatch({
			type: "load_starships",
			payload: data.results
		});
	}


	useEffect(() => {
		if (store.people.length === 0) getPeople();
		if (store.planets.length === 0) getPlanets();
		if (store.starships.length === 0) getStarships();
	}, []);

return (
	<div className="container mt-5">
            
            
            <h1 className="text-danger">Characters</h1>
            <div className="d-flex flex-row overflow-auto mb-5">
                {store.people.map((person) => (
                    <Card key={person.uid} item={person} type="people" />
                ))}
            </div>


            
            <h1 className="text-danger">Planets</h1>
            <div className="d-flex flex-row overflow-auto mb-5">
                {store.planets.map((planet) => (
                    <Card key={planet.uid} item={planet} type="planets" />
                ))}
            </div>


            
            <h1 className="text-danger">Starships</h1>
            <div className="d-flex flex-row overflow-auto mb-5">
                {store.starships.map((ship) => (
                    <Card key={ship.uid} item={ship} type="starships" />
                ))}
            </div>

        </div>
);
};