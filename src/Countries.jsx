import React, { use, useState } from 'react';
import Country from './Country';
import './App.css';

const Countries = ({ takeCountries }) => {

    const getData = use(takeCountries);
    const countries = getData.countries;
    const [visitedCountry, setVisitedCountry] = useState([]);

    const countryInfo = (country) => {
        console.log('Clicked', country)
        const addedCountries = [...visitedCountry, country]
        setVisitedCountry(addedCountries)
        console.log(visitedCountry)
    }

    console.log(countries)

    return (
        <div>
            <h1>In the Countries</h1>
            <h3>Total Countries visited : {visitedCountry.length}</h3>
            <ol>
                {
                    visitedCountry.map(countrydata => <li key={countrydata.cca3.cca3}>{countrydata.name.common}</li>)
                }
            </ol>
            <div className='boss'> 
                {
                    countries.map(data => <Country key={data.cca3.cca3} countryInfo={countryInfo} country={data}></Country>)
                }
            </div>
        </div>
    );
};

export default Countries;