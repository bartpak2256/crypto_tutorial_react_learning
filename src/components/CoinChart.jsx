import { useEffect, useState } from "react";
import {Line} from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip, 
    Legend,
    TimeScale,
    Filler
} from 'chart.js'
import 'chartjs-adapter-date-fns';


ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip, 
    Legend,
    TimeScale,
    Filler
)


const API_URL = import.meta.env.VITE_API_DETAILS_URL;

function CoinChart({coinId}) {
    
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [days, setDays] = useState(7);
    const [chartData, setChartData] = useState([])

    const getChartData = useEffect(()=>{
        
        const fetchData = async () =>{
            try{
                const res = await fetch(`${API_URL}${coinId}/market_chart?vs_currency=eur&days=${days}`);
                if (!res.ok)throw new Error("Response was not ok!");
                const data = await res.json();
                
                const prices = data.prices.map((price) => {return {
                    x:price[0],//timestamp
                    y:price[1]//price
                }})
                
                setChartData({
                    datasets:[{
                        label: 'Price (EUR)',
                        data: prices,
                        fill: true,
                        borderColor: '#007bff',
                        backgroundColor: 'rgba(0,123,255,0.1',
                        pointRadius:0,
                        tension: 0.3
                
                    }]
                })

                
            }catch(err){
            setError(err);
            }finally{
            setLoading(false);
                }
            }
        fetchData();
        
    }
    , [coinId])
    
    if (loading) return <p>Loading Chart...</p>
    if (error) return ''

    return (
        <div style={{marginTop:'30px'}}>
            <Line
            data={chartData}
            options={{
                responsive:true,
                plugins:{
                    legend:{display:false},
                    tooltip:{mode:'index', intersect:false}
                },
                scales:{
                    x:{
                        type:'time',
                        time:{
                            unit:'day'// TODO can make this dynamic based on the value of days state
                        },
                        ticks:{
                            autoSkip:true,
                        }
                    },
                    y:{
                        ticks:{
                            callback: (val) =>`$${val.toLocaleString()}` 
                        }
            
                    }
                }
            
            }}
            />
        </div>
    );
}
export default CoinChart;