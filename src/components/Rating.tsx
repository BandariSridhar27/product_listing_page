import React from "react";
import { StarIcon } from '@heroicons/react/24/solid';

interface RatingProps {
    ratingValue: number; // e.g. 4.3
    ratingCount: number; // e.g. 20
}

const Rating: React.FC<RatingProps> = ({ ratingValue, ratingCount }) => {
    const fullStars = Math.floor(ratingValue);
    const halfStar = ratingValue - fullStars >= 0.5;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

    return (
        <div className="flex items-center">
            {[...Array(fullStars)].map((_, i) => (
                <StarIcon key={`full_${i}`} className="h-5 w-5 text-yellow-400" aria-hidden="true" />
            ))}
            {halfStar && (
                <StarIcon
                    key="half"
                    className="h-5 w-5 text-yellow-400 opacity-50"
                    aria-hidden="true"
                    style={{ clipPath: 'inset(0 50% 0 0)' }} // simulate half a star by clipping
                />
            )}
            {[...Array(emptyStars)].map((_, i) => (
                <StarIcon key={`empty_${i}`} className="h-5 w-5 text-gray-300" aria-hidden="true" />
            ))}
            <span className="ml-2 text-gray-600 text-sm">({ratingCount})</span>
        </div>
    );
};

export default Rating;
