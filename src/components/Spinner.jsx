import {BarLoader} from 'react-spinners'

function Spinner({color='blue', size='150'}) {
    
const override ={
    display:'block',
    margin: '0 auto 50px auto'
}
    return (
        <div>
            <BarLoader
            color={color}
            size={size}
            cssOverride={override}
            aria-label='Loading...'
            />

        </div>
    );
}
export default Spinner;