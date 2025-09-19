import React from "react";

interface BadgeProps {
    text: string;
    type?: "hot" | "new" | "sale"; // allow future extensibility
}

const badgeColors = {
    hot: "bg-red-600 text-white",
    new: "bg-green-600 text-white",
    sale: "bg-yellow-400 text-black",
};

const Badge: React.FC<BadgeProps> = ({ text, type = "hot" }) => {
    return (
        <span
            className={`inline-block px-2 py-0.5 text-xs font-semibold rounded ${badgeColors[type] || badgeColors.hot
                }`}
            aria-label={`${text} badge`}
        >
            {text}
        </span>
    );
};

export default Badge;
