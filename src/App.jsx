
import { Suspense } from 'react';
import './App.css'
import Countries from './Components/Countries/Countries';

const FetchAPI = fetch("https://openapi.programming-hero.com/api/all")
.then(res => res.json());

function App() {
  

  return (
    <>
     <Suspense fallback={<p>Country is loading....</p>}>
      <Countries countriesPromise={FetchAPI}/>
     </Suspense>
    </>
  )
}

export default App
