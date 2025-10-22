import { useState, useEffect} from 'react'

import './App.css'

function App() {
  const [pets, setPets] = useState([])

  useEffect(() => {
    setTimeout(()=>{
      setPets([
        {name: 'Rex', type: 'dog'},
        {name: 'Mittens', type: 'cat'},
        {name: 'Goldie', type: 'fish'}
      ])  
    },500)
  }, [])

  return (
  <div>
      <h1>Adopt a pet
      </h1>
    </div>
  )
}

export default App
