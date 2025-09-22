import React, { useState } from 'react';
import './App.css';

const Country = ({country, countryInfo}) => {
    const [visited, setVisited] = useState(false);

    const handleVisit = () => {
        setVisited(visited ? false : true); 
        countryInfo(country);
    }

    return (
        <div className='member'>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <div>
                <p>Name : {country.name.common}</p>
                <span>Population : {country.population.population}</span> <br />
                <div className='areaKiddo'>
                    <span>Area : {country.area.area}</span>
                    <button className={`smallCountry ${country.area.area>= 300000 && 'bigCountry'}`}>{country.area.area>= 300000 ? 'Big Country' : 'Small Country'}</button>
                </div>
                <button className={`generalBtn ${visited && 'visitedBtn'}`} onClick={handleVisit}>{visited ? 'Visited' : 'Not Visited'}</button>
            </div>
        </div>
    );
};

export default Country;