import React, { useState } from "react";

interface Category {
  id: string;
  name: string;
  items: string[];
}

interface SidebarProps {
  categories: Category[];
  onFilterChange: (categoryId: string, item: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ categories, onFilterChange }) => {
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({});
  const toggleCategory = (id: string) => {
    setExpandedCategories((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const VISIBLE_ITEM_COUNT = 6;

  return (
    <aside className="w-60 border border-gray-200 rounded p-4 bg-white">
      {categories.map((category) => {
        const isExpanded = expandedCategories[category.id];
        const itemsToShow = isExpanded ? category.items : category.items.slice(0, VISIBLE_ITEM_COUNT);
        const showViewMore = category.items.length > VISIBLE_ITEM_COUNT && !isExpanded;

        return (
          <div key={category.id} className="mb-6">
            <button
              className="w-full flex justify-between items-center text-left font-semibold text-gray-800 mb-2"
              onClick={() => toggleCategory(category.id)}
              aria-expanded={isExpanded ? "true" : "false"}
              aria-controls={`category-items-${category.id}`}
            >
              {category.name}
              <span>{isExpanded ? "-" : "+"}</span>
            </button>
            <ul id={`category-items-${category.id}`} className="pl-4">
              {itemsToShow.map((item) => (
                <li key={item} className="mb-1">
                  <label className="inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="form-checkbox h-4 w-4 text-indigo-600"
                      onChange={() => onFilterChange(category.id, item)}
                    />
                    <span className="ml-2 text-gray-700">{item}</span>
                  </label>
                </li>
              ))}
              {showViewMore &&
                <li>
                  <button
                    onClick={() => toggleCategory(category.id)}
                    className="text-indigo-600 hover:underline text-sm mt-1"
                  >
                    View more
                  </button>
                </li>}
              {/* If fewer than visible count */}
              {itemsToShow.length < VISIBLE_ITEM_COUNT &&
                Array(VISIBLE_ITEM_COUNT - itemsToShow.length).fill(null).map((_, i) => (
                  <li key={`placeholder-${i}`} className="mb-1 text-gray-400 italic select-none">Placeholder</li>
                ))}
            </ul>
          </div>
        );
      })}
    </aside>
  );
};

export default Sidebar;
