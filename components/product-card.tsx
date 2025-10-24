// "use client";

// import Link from "next/link";
// import Stripe from "stripe";
// import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
// import Image from "next/image";

// interface Props {
//     product: Stripe.Product[];
// }

// export const ProductCard = ({ product }: Props) => {
//     const price = product.default_price as Stripe.Price;


//     return (
//         <Link href={"/products/1"}>
//             <Card>
//                 {product.images && product.images[0] && (
//                         <div className="relative w-full h-64">
//                           <Image
//                             alt={product.name}
//                             src={product.images[0]}
//                             layout="fill"
//                             objectFit="cover"
//                             className="transition-opacity duration-500 ease-in-out"
//                           />
//                         </div>
//                       )}

//                       <CardHeader>
//                         {" "}
//                         <CardTitle>{product.name}</CardTitle>
//                         <CardContent>
//                             {price && price.unit_amount && (
//                                 <p> ${(price.unit_amount / 100).toFixed(2)}</p>
//                             )}

//                         </CardContent>
//                       </CardHeader>
//             </Card>
//         </Link>
//     );
// };

// 

"use client";

import Link from "next/link";
import Stripe from "stripe";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import Image from "next/image";
import { Button } from "./ui/button";

interface Props {
  product: Stripe.Product;
}

export const ProductCard = ({ product }: Props) => {
  const price = product.default_price as Stripe.Price | null;

  return (
    <Link href={`/products/${product.id}`}>
      <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 rounded-2xl">
        {/* Product Image */}
        {product.images && product.images.length > 0 ? (
          <div className="relative w-full h-64">
            <Image
              alt={product.name}
              src={product.images[0]}
              fill
              style={{ objectFit: "cover" }}
              className="transition-opacity duration-500 ease-in-out"
              sizes="(max-width: 768px) 100vw,
                     (max-width: 1200px) 50vw,
                     33vw"
              priority={true} // only if this card appears above the fold
            />
          </div>
        ) : (
          <div className="relative w-full h-64 bg-gray-100 flex items-center justify-center text-gray-400">
            <span>No image available</span>
          </div>
        )}

        {/* Product Info */}
        <CardHeader>
          <CardTitle className="text-lg font-semibold truncate">
            {product.name}
          </CardTitle>
        </CardHeader>

        <CardContent className="p-4 flex-grow flex flex-col justify-between">
          {product.description && (
            <p className="text-gray-600 text-sm mb-2">{product.description}</p>
          )}
          {price && "unit_amount" in price && price.unit_amount ? (
            <p className="text-lg font-semibold text-gray-800">
              ${(price.unit_amount / 100).toFixed(2)}
            </p>
          ) : (
            <p className="text-sm text-gray-500">Price unavailable</p>
          )}
          <Button>View Details</Button>
        </CardContent>
      </Card>
    </Link>
  );
};
