import CoinCard from "../components/CoinCard";
import LimitSelector from "../components/LimitSelector"
import OrderSelector from "../components/OrderSelector"
import FilterInput from "../components/FilterInput"
import Paginator from "../components/Paginator"
import Spinner from "../components/Spinner";

function HomePage({
    coins,
    filter,setFilter,
    limit,setLimit,
    sortBy,setSortBy,
    sortTheseBy,setSortTheseBy,
    loading,error,
    page,setPage
}) {
    const filteredCoins = coins.filter((coin)=>{
        return coin.name.toUpperCase().includes(filter.toUpperCase())
        || coin.symbol.toUpperCase().includes(filter.toUpperCase());
      }).slice().sort((a,b)=>{
        switch(sortTheseBy){
          case 'market_cap_desc':
            return b.market_cap - a.market_cap;
          case 'market_cap_asc':
            return a.market_cap - b.market_cap;
          case 'volume_desc':
            return b.total_volume - a.total_volume;
          case 'volume_asc':
            return a.total_volume - b.total_volume;
        }
      });

    return (
    <div>
        <h1>🚀 Crypto Dash 🚀</h1>
        
        {error && <div className="error">{error}</div>}
        <div className="top-controls">
        <FilterInput onFilterChange={setFilter} filter={filter}/>
        <LimitSelector limit={limit} onLimitChanged={setLimit}/>
        <OrderSelector sortBy={sortBy} label="Order All By:" onChange={setSortBy}/>
        <OrderSelector sortBy={sortTheseBy} label="Sort Selection:" onChange={setSortTheseBy}/>
        </div>
        {loading && <Spinner color='white' size = '450'/>}
        {!loading && !error &&(<>
        <main className='grid'>
            {filteredCoins.length > 0 ?filteredCoins.map((coin)=> (
                <CoinCard key={coin.id} coin={coin}/>
            )):
            (<p>No matching coins</p>)
            }
        </main>
        <Paginator setPage={setPage} page={page}/>
        </>
        )
        }
    </div>
    );
}
export default HomePage;