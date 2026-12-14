function OrderSelector({sortBy, onChange, label}) {
    return (<div className='controls'>
    <label htmlFor="sortBy">{label}</label>
    <select name="sortBy" id="sortBy" value={sortBy} onChange={(e) => onChange(e.target.value)}>
        <option value="market_cap_desc">Market Cap (desc)</option>
        <option value="market_cap_asc">Market Cap (asc)</option>
        <option value="volume_desc">Volume (desc)</option>
        <option value="volume_asc">Volume (asc)</option>
    </select>
    </div>
    );
}
export default OrderSelector;