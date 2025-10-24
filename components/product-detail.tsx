import { Stripe } from "stripe";
import Image from "next/image";
import { Button } from "./ui/button";

interface props {
    product: Stripe.Product;
}


export const ProductDetail = ({ product}: props) => {
    const price = product.default_price as Stripe.Price;

    return(
        <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row gap-8 items-center">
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
                    No Image Available
                  </div>
                )}
            <div>
                <h1> {product.name}</h1>
                {product.description && <p> {product.description}</p>}

            {price && "unit_amount" in price && price.unit_amount ? (
            <p className="text-lg font-semibold text-gray-800">
              ${(price.unit_amount / 100).toFixed(2)}
            </p>
          ) : (
            <p className="text-sm text-gray-500">Price unavailable</p>
          )}
          <div>
            <Button variant="outline"> - </Button>
            <span> 0 </span>
            <Button variant="outline"> + </Button>
          </div>
            </div>
        </div>    
        
    );
};