function Paginator({page, setPage}) {
    

    return (
        <div className="mx-auto mt-5 text-center">
        {page > 1 &&(
        <button onClick={() => setPage(Math.max(page-1, 1))} className="btn mr-2 btn-secondary cursor-pointer bg-blue-500 rounded p-2">&lt;</button>
        )}
        
        <span className="text-xl">Page:{page}</span>
        <button onClick={() =>{setPage(page+1)}} className="ml-2 btn btn-secondary cursor-pointer bg-blue-500 rounded p-2">&gt;</button>
      </div>
    );
}

export default Paginator;
