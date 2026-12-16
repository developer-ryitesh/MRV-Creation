"use client";
import React, { useState } from "react";
import Link from "next/link";
import { FaCartPlus, FaChevronLeft, FaChevronRight } from "react-icons/fa";

// Raw API structure
interface RawProduct {
  id: string;
  price: number;
  productDescription: {
    name: string;
    urlKey: string;
  };
  productImages: {
    thumbImage: string;
  }[];
  ProductAttributeValueIndex?: {
    optionText: string;
  }[];
  productInventory?: {
    stockAvailability: boolean;
  };
}

interface ProductSliderProps {
  title: string;
  products: RawProduct[];
  onAddToCart?: (product: TransformedProduct) => void;
}

interface TransformedProduct {
  id: string;
  name: string;
  url: string;
  image: {
    src: string;
    alt: string;
  };
  color: string;
  price: {
    value: number;
    text: string;
  };
  inStock: boolean;
}

export function ProductSlider({ title, products, onAddToCart }: ProductSliderProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slidesToShow = 4;
  const maxSlides = Math.max(0, products.length - slidesToShow);

  const nextSlide = () => {
    setCurrentSlide(prev => Math.min(prev + 1, maxSlides));
  };

  const prevSlide = () => {
    setCurrentSlide(prev => Math.max(prev - 1, 0));
  };

  const handleAddToCart = (product: TransformedProduct) => {
    if (onAddToCart) onAddToCart(product);
  };

  // Transform raw API data
  const transformedProducts: TransformedProduct[] = products.map((product) => ({
    id: product.id,
    name: product.productDescription?.name ?? "Unnamed Product",
    url: `/${product.productDescription?.urlKey ?? product.id}`,
    image: {
      src: product.productImages?.[0]?.thumbImage ?? "",
      alt: product.productDescription?.name ?? "Product Image",
    },
    color: product.ProductAttributeValueIndex?.[0]?.optionText ?? "N/A",
    price: {
      value: product.price,
      text: `₹${product.price}`,
    },
    inStock: product.productInventory?.stockAvailability ?? false,
  }));

  return (
    <div className="product_wrapper" id="products">
      <h4 className="text-center text-md font-semibold text-gray-700 mb-6">{title}</h4>
      <div className="position-relative container mx-auto px-4">
        <div className="relative">
          {/* Arrows */}
          <button onClick={prevSlide} disabled={currentSlide === 0} className={`absolute left-0 top-1/2 transform -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-all duration-200 ${currentSlide === 0 ? 'opacity-50 cursor-not-allowed' : 'opacity-100 cursor-pointer'}`} aria-label="Previous">
            <FaChevronLeft className="text-gray-600" />
          </button>
          <button onClick={nextSlide} disabled={currentSlide >= maxSlides} className={`absolute right-0 top-1/2 transform -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-all duration-200 ${currentSlide >= maxSlides ? 'opacity-50 cursor-not-allowed' : 'opacity-100 cursor-pointer'}`} aria-label="Next">
            <FaChevronRight className="text-gray-600" />
          </button>

          {/* Product Carousel */}
          <div className="overflow-hidden">
            <div className="flex transition-transform duration-300 ease-in-out" style={{ transform: `translateX(-${currentSlide * (100 / slidesToShow)}%)`, width: `${(transformedProducts.length / slidesToShow) * 100}%` }}>
              {transformedProducts.map((product) => (
                <div key={product.id} className="flex-shrink-0 px-2" style={{ width: `${100 / transformedProducts.length}%` }}>
                  <div className="product_box bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                    <div className="product_img relative">
                      <Link href={`/products${product.url}`}>
                        <img src={product.image.src} alt={product.image.alt} className="w-full object-cover hover:scale-105 transition-transform duration-300" />
                      </Link>
                    </div>
                    <div className="p-4">
                      <h6 className="nameTruncate mb-2">
                        <Link href={`/frontend/products${product.url}`} className="nameEllipsis text-gray-800 font-medium hover:text-purple-600 transition-colors duration-200 line-clamp-2" title={product.name}>
                          {product.name}
                        </Link>
                      </h6>
                      <div className="flex_detail mb-2">
                        <div className="color text-sm text-gray-600">
                          Color: <span className="font-medium text-gray-800">{product.color}</span>
                        </div>
                      </div>
                      <div className="mb-3">
                        <p className="pr_detail text-lg font-bold text-purple-600">
                          {product.price.text}
                        </p>
                      </div>
                      <button type="button" className="bttn btn btn-primary w-full bg-[#4e378a] hover:bg-[#3d2b6b] text-white py-2 px-4 rounded-md flex items-center justify-center gap-2 transition-colors duration-200" onClick={() => handleAddToCart(product)} disabled={!product.inStock}>
                        <FaCartPlus className="text-sm" />
                        <span className="text-sm font-medium">
                          {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}