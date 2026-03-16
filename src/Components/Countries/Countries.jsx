import { use, useState } from "react";
import Country from "../Country/Country";
import './Countries.css'

export default function Countries({countriesPromise}){

    const [visitedCountries, setVisitedCountries] = useState([]);
    const [visitedFlags, setVisitedFlags] = useState([]);

    const countriesData = use(countriesPromise);
    const countries = countriesData.countries;
    
    const handleVisitedCountries = (country) => {
        const newVisitedCountries = [...visitedCountries, country];
        setVisitedCountries(newVisitedCountries);
        
    }

    const handleVisitedFlags = (flag) => {
        const newVisitedFlags = [...visitedFlags, flag];
        setVisitedFlags(newVisitedFlags);
    }
    
    return(
        <>
        <h1>We have {countries.length} countries.</h1>
        <p>Total Visited countries: {visitedCountries.length}</p>
        <ol>
            {visitedCountries.map((vc,i) => <li key={i}>{vc.name.common}</li>)}
        </ol>
        
        <p>Total Visited flags: {visitedFlags.length}</p>
        <div className="visited-flags">
            {visitedFlags.map((vf,i) => <img key={i} src={vf}/>)}
        </div>
        
        <div className="countries">
        {countries.map(country => 
        <Country 
        key={country.ccn3.ccn3} 
        country={country} 
        handleVisitedCountries={handleVisitedCountries}
        handleVisitedFlags={handleVisitedFlags}
        />)}
        </div>
        </>
    )
}