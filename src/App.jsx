
import { Suspense } from 'react'
import './App.css'
import Countries from './Countries'

const takeCountries = fetch('https://openapi.programming-hero.com/api/all').then(res=>res.json())

function App() {

  return (
    <>
      <Suspense fallback={<h3>Nadir on the go.....</h3>}>
        <Countries takeCountries={takeCountries}></Countries>
      </Suspense>
    </>
  )
}

export default App
