

"use client";

import Stripe from "stripe";
import { Card } from "@/components/ui/card"; 
import { useEffect, useState } from "react";
import Image from "next/image";
import { CardContent } from "@/components/ui/card";
import { CardTitle } from "@/components/ui/card";

interface Props {
  products: Stripe.Product[];
}

export const Carousel = ({ products }: Props) => {
  const [current, setCurrent] = useState<number>(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % products.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [products.length]);

  const currentProduct = products[current];
  const price = currentProduct.default_price as Stripe.Price;

  return (
    <Card className="relative overflow-hidden rounded-lg shadow-md border-gray-300">
      {currentProduct.images && currentProduct.images[0] && (
        <div className="relative w-full h-64">
          <Image
            alt={currentProduct.name}
            src={currentProduct.images[0]}
            layout="fill"
            objectFit="cover"
            className="transition-opacity duration-500 ease-in-out"
          />
        </div>
      )}
      <CardContent className="absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity">
        <CardTitle className="text-3xl font-bold text-white mb-2">
          {currentProduct.name}</CardTitle>
        {price && price.unit_amount && (
            <p> ${(price.unit_amount / 100).toFixed(2)}</p>
        )}
      </CardContent>
    </Card>
  );
};

// "use client";

// import Stripe from "stripe";
// import { Card, CardContent, CardTitle } from "@/components/ui/card";
// import { useEffect, useState } from "react";
// import Image from "next/image";

// interface Props {
//   products: Stripe.Product[];
// }

// export const Carousel = ({ products }: Props) => {
//   const [current, setCurrent] = useState<number>(0);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrent((prev) => (prev + 1) % products.length);
//     }, 3000);

//     return () => clearInterval(interval);
//   }, [products.length]);

//   const currentProduct = products[current];
//   const price = currentProduct.default_price as Stripe.Price;

//   return (
//     <Card className="overflow-hidden">
//       {currentProduct.images?.[0] && (
//         <div className="relative w-full h-64">
//           <Image
//             key={currentProduct.id} // <-- ensures re-render when product changes
//             alt={currentProduct.name}
//             src={currentProduct.images[0]}
//             fill
//             style={{ objectFit: "cover" }}
//             priority
//           />
//         </div>
//       )}
//       <CardContent>
//         <CardTitle className="text-lg font-semibold mt-2">
//           {currentProduct.name}
//         </CardTitle>
//         {price?.unit_amount && (
//           <p className="text-gray-600">${(price.unit_amount / 100).toFixed(2)}</p>
//         )}
//       </CardContent>
//     </Card>
//   );
// };

