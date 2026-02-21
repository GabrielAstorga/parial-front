import { useEffect, useState } from 'react'

import './App.css'
import { api } from './api/api';
import type { People } from './type';
import { CharacterList } from './components/CharacterList/CharacterList';
import { Error,Loader } from './components/Error/Error_Loader';


function App() {
  const [loading, setLoading] = useState<boolean>(true);
  const [page,setPage]= useState<number>(1);
  
  const [people, setPeople] = useState<People[]>([]);
  const [error, setError]= useState<string | null>(null);
  
  const fetchPeoplePage = async (page: number) => {
    setLoading(true);
    await api
      .get(`/?page=${page }`)
      // array = [...array, ...new_array]
      .then((e) => setPeople([...people,...e.data.results]))
      .catch((e) => {
        setError(e);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(()=>{
    fetchPeoplePage(page)},[page]
    
  )


  return (
  <div className='todo'>

    
    {loading && <Loader />}

    
    {error && <Error message={error} />}

    
    {!loading && !error && <CharacterList people={people} />}

   {!loading && !error && (
  <div className='botonpagina'>
    <button onClick={() => setPage(page + 1)}>Página siguiente</button>
  </div>
)}
  </div>
)
}

export default App
