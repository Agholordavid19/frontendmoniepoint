import React from "react";
import {useGetAllProductsQuery, useGetProductByIdQuery} from "../../apis/fakeStoreApi.jsx";
import {Link} from "react-router";


const Products = () =>{
    const {data} = useGetAllProductsQuery();
    return (
       <>
           <div>Product</div>
           <div className="grid grid-cols-3 gap-4">
               {data?.map(d => (
                   <div key={d.id} className="px-3 py-3 items-center">
                       <Link to={`/products/${d.id}`}>
                           <div className="py-1">
                               <img src={d.image} alt={d.title}/>
                           </div>
                           <h2>{d.title}</h2>
                           <p>&#8358;{d.price}</p>
                       </Link>
                   </div>
               ))}
           </div>
       </>

    )
}
export default Products