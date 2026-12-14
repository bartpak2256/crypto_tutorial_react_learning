import { useState, useEffect } from "react";
import HomePage from "./pages/home";
import AboutPage from "./pages/about";
import Header from "./components/Header";
import NotFoundPage from "./pages/not-found";
import CoinDetailsPage from "./pages/coin-details";
import {Routes, Route} from 'react-router';

const BASE_API_URL= import.meta.env.VITE_API_URL;

const  App = () => {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [limit, setLimit] = useState(5);
  const [filter, setFilter] = useState('');
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState('market_cap_desc');
  const [sortTheseBy, setSortTheseBy] = useState('market_cap_desc');

  useEffect(()=>{
    const fetchCoins = async () =>{
      try{
        const res = await fetch(`${BASE_API_URL}&order=${sortBy}&per_page=${limit}&page=${page}&sparkline=false`);
        if(!res.ok)throw new Error("failed to fetch data");
        const data = await res.json();
        setCoins(data);
      }catch(err){
        setError(err.message);
      }finally{
        setLoading(false);
      }
    }
    fetchCoins();
  },[limit, sortBy,page]);

  


  return (
    <>
      <Header/>
      <Routes>
        <Route path='/' element={
          <HomePage
            coins={coins}
            filter={filter} setFilter={setFilter}
            limit={limit} setLimit={setLimit}
            sortBy={sortBy} setSortBy={setSortBy}
            sortTheseBy={sortTheseBy} setSortTheseBy={setSortTheseBy}
            error={error}
            loading={loading}
            page={page} setPage={setPage}
          />
          }/>
          <Route path={`/about/`} element={<AboutPage/>}/>
          <Route path={`/coin/:id`} element={<CoinDetailsPage/>}/>
          <Route path='*' element={<NotFoundPage/>}></Route>
      </Routes>
    </>
  );
}

export default App;