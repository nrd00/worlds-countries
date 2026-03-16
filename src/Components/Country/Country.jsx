import { useState } from 'react';
import './Country.css'

const Country = ({country, handleVisitedCountries, handleVisitedFlags}) => {
    const [visited, setVisited] = useState(false);

    const handleVisited = () => {
        setVisited(!visited)
        handleVisitedCountries(country);
    }
    return(
        <div className={`country ${visited && 'visited-country'}`}>
        <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
        <h3>Country: {country.name.common}</h3>
        <p>Population: {country.population.population}</p>
        <p>Area: {country.area.area} {country.area.area < 300000 ? "Small Country" : "Big Country"}</p>
        <button 
        onClick={handleVisited}
        >
            {visited?"Visited":"Not Visited"}
        </button>
        <button
        onClick={()=>handleVisitedFlags(country?.flags?.flags.png)}
        >Add Visited Flags</button>
        </div>
    )
}


export default Country