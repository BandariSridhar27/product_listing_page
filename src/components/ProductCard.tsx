import React from 'react';
import { HeartIcon, StarIcon } from '@heroicons/react/24/solid';
import Badge from "./Badge";

interface ProductCardProps {
    id: string;
    name: string;
    price: number;
    discountPrice: number;
    discountPercent: number;
    ratingValue: number;
    ratingCount: number;
    isHot: boolean;
    colors: string[]; // Color hex codes or color names
    imageUrl: string;
    selectedColor?: string;
    onColorSelect?: (color: string) => void;
}

// Currency formatter for INR
const formatINRCurrency = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

const ProductCard: React.FC<ProductCardProps> = ({
    name,
    price,
    discountPrice,
    discountPercent,
    ratingValue,
    ratingCount,
    isHot,
    colors,
    imageUrl,
    selectedColor,
    onColorSelect,
}) => {
    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition shadow-gray-300 flex flex-col">
            <div className="relative">
                <img
                    src={imageUrl}
                    alt={name}
                    className={`w-full h-48 object-cover ${selectedColor ? 'bg-' + selectedColor : ''}`}
                    loading="lazy"
                />
                {isHot && (
                    <div className="absolute top-2 left-2">
                      <Badge text="HOT" type="hot" />
                    </div>
                )}
            </div>
            <div className="flex flex-col flex-grow p-4">
                <h3 className="font-semibold text-gray-900 text-lg truncate">{name}</h3>
                <div className="mt-1 flex items-center space-x-2">
                    <span className="text-gray-500 line-through">{formatINRCurrency(price)}</span>
                    <span className="text-indigo-600 font-bold">{formatINRCurrency(discountPrice)}</span>
                    <span className="text-green-600 font-semibold">({discountPercent}%)</span>
                </div>
                <div className="flex items-center mt-2">
                    {[...Array(5)].map((_, i) => (
                        <StarIcon
                            key={i}
                            className={`h-5 w-5 ${i < Math.round(ratingValue) ? 'text-yellow-400' : 'text-gray-300'
                                }`}
                            aria-hidden="true"
                        />
                    ))}
                    <span className="ml-2 text-gray-600 text-sm">({ratingCount})</span>
                </div>
                {/* Color swatches */}
                <div className="mt-3 flex space-x-2">
                    {colors.map((color) => {
                        const isSelected = selectedColor === color;
                        return (
                            <button
                                key={color}
                                className={`w-6 h-6 rounded-full border-2 ${isSelected ? 'border-indigo-600' : 'border-gray-300'
                                    }`}
                                style={{ backgroundColor: color }}
                                onClick={() => onColorSelect && onColorSelect(color)}
                                aria-label={`Select color ${color}`}
                                type="button"
                            />
                        );
                    })}
                </div>
                {/* Quick action buttons */}
                <div className="mt-auto mt-4 flex justify-end space-x-3">
                    <button
                        aria-label="Add to wishlist"
                        className="text-gray-400 hover:text-red-500 focus:outline-none focus:ring-2 focus:ring-red-500 rounded"
                        type="button"
                    >
                        <HeartIcon className="h-6 w-6" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
