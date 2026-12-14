function LimitSelector({limit, onLimitChanged}) {
    return (<div className='controls'>
    <label htmlFor="limit">Show:</label>
    <select name="limit" id="limit" value={limit} onChange={(e) => onLimitChanged(Number(e.target.value))}>
        <option value="5">5</option>
        <option value="10">10</option>
        <option value="20">20</option>
        <option value="50">50</option>
    </select>
    </div>
    );
}
export default LimitSelector;