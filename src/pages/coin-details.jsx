import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import Spinner from "../components/Spinner";
import CoinChart from "../components/CoinChart";

const API_URL = import.meta.env.VITE_API_DETAILS_URL;

function CoinDetailsPage() {
    const {id} = useParams();
    const [coin, setCoin] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect( ()=>{
        const fetchCoin = async () =>{
            try{
                const res = await fetch(`${API_URL}/${id}`, {headers:{'x-cg-demo-api-key':'CG-qbAybTiCXps34sK23pvzjrNv'}});
                if (!res.ok) throw new Error("Response is not ok!");
                const details = await res.json();
                setCoin(details); 
            }catch(err){
                setError(err);
            }finally{
                setLoading(false);
                
            }
            
            
        }
        fetchCoin();
    },[id])
    
    return (
        <>
        {error && <h1>Error! {error}</h1>}
        {
        <div className="coin-details-container">
            <Link to='/'>Back To Home</Link>
            <h1 className="coin-details-title">
                {coin ? `${coin.name} (${coin.symbol})` : 'Coin Details'}
            </h1>

            {loading && <Spinner/>}
            {error && <div className='error'> {error}</div>}

            {!loading && !error && (
                <>
                <img src={coin.image.large} alt={coin.name} className="coin-details-image" />
                <p>{coin.description.en.split('. ')[0] + '.'}</p>
                <div className="coin-details-info">
                    <h3>Rank: #{coin.market_cap_rank}</h3>
                    <h3>Current Price: €{coin.market_data.current_price.eur.toLocaleString()}</h3>
                    <CoinChart coinId={coin.id}/>
                </div>
                </>
            )
            
            }
        </div>
        }
        </>
    );
}

export default CoinDetailsPage;