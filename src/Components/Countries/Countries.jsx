import { use, useState } from "react";
import Country from "../Country/Country";
import './Countries.css'

export default function Countries({countriesPromise}){

    const [visitedCountries, setVisitedCountries] = useState([]);

    const countriesData = use(countriesPromise);
    const countries = countriesData.countries;
    
    const handleVisitedCountries = (country) => {
        const newVisitedCountries = [...visitedCountries, country];
        setVisitedCountries(newVisitedCountries);
        
    }
    
    return(
        <>
        <h1>We have {countries.length} countries.</h1>
        <p>Total Visited countries: {visitedCountries.length}</p>
        <ol>
            {visitedCountries.map(vc => <li>{vc.name.common}</li>)}
        </ol>
        <div className="countries">
        {countries.map(country => <Country key={country.ccn3.ccn3} country={country} handleVisitedCountries={handleVisitedCountries}/>)}
        </div>
        </>
    )
}