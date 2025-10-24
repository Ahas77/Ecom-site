// import Stripe from "stripe";
// import { ProductCard } from "./product-card";

// interface Props {
//     product: Stripe.Product[];
// }

// export const ProductList = ({ product }: Props) => {
//     return (
//         <div>
//             <div>
//                 <input type="text" placeholder="Search products..." />
//             </div>

//             <ul>
//                 {product.map((product, key) => {
//                     return (
//                         <li key={key}>
//                            <ProductCard product={product} />
//                         </li>  
//                     ) 

//                 })}   
//             </ul>
//         </div>
//     );
// };

"use client";

import Stripe from "stripe";
import { ProductCard } from "./product-card";
import { useState } from "react";

interface Props {
  products: Stripe.Product[];
}

export const ProductList = ({ products }: Props) => {
  const [searchTerm, setSerachTerm] = useState<string>("")
  
  const filteredProducts = products.filter((product) =>{
    const term = searchTerm.toLowerCase()
    const nameMatch = product.name.toLowerCase().includes(term)
    const description = product.description ? product.description.toLowerCase().includes(term) : false

    return nameMatch || description
  });

  return (
    <div className="space-y-4">
      <div>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSerachTerm(e.target.value)}
          placeholder="Search products..."
          className="border p-2 rounded w-full"
        />
      </div>

      <ul className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {filteredProducts.map((product, key) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </div>
  );
};
