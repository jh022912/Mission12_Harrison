// CategoryFilter.tsx — Sidebar component that lets the user filter books by category.
//
// NEW BOOTSTRAP FEATURE #1: Bootstrap Accordion
// The entire filter is wrapped in a Bootstrap Accordion so users can collapse/expand it.
// Classes used: accordion, accordion-item, accordion-header, accordion-button,
//               accordion-collapse, collapse, show, accordion-body
// This was NOT covered in the class videos — it's the first of two new Bootstrap features.
//
// Pattern from class videos:
//   - Fetch categories once on mount (empty dependency array [])
//   - Render checkboxes with .map() — each category name is the unique key
//   - Toggle/ternary pattern in handleCheckboxChange to add/remove from the array
//   - Props flow down (selectedCategories) and callbacks flow up (onCategoryChange)

import { useEffect, useState } from 'react';

type CategoryFilterProps = {
  selectedCategories: string[];
  onCategoryChange: (categories: string[]) => void;
};

function CategoryFilter({ selectedCategories, onCategoryChange }: CategoryFilterProps) {
  const [categories, setCategories] = useState<string[]>([]);

  // Fetch the list of distinct categories from the backend.
  // Empty dependency array [] means this runs once on mount only.
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch('https://mission13bookbackend-hxgvbqh6egd8eyhg.westus2-01.azurewebsites.net/api/Books/categories');
        const data: string[] = await response.json();
        setCategories(data);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };

    fetchCategories();
  }, []);

  // Toggle/ternary pattern from the class notes:
  // If the category is already checked, remove it (.filter keeps everything EXCEPT it).
  // If it's not checked yet, add it (spread operator creates new array + appends it).
  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const updatedCategories = selectedCategories.includes(value)
      ? selectedCategories.filter((c) => c !== value)   // already checked → remove
      : [...selectedCategories, value];                  // not checked → add
    onCategoryChange(updatedCategories);
  };

  // Clear all selected categories
  const handleClearAll = () => {
    onCategoryChange([]);
  };

  return (
    // Bootstrap Accordion — NEW Bootstrap feature #1 (not covered in class videos)
    // The accordion wraps the filter in a collapsible panel so users can hide it when not needed.
    <div className="accordion mb-3" id="categoryAccordion">
      <div className="accordion-item">
        <h2 className="accordion-header" id="categoryHeading">
          <button
            className="accordion-button fw-semibold"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#categoryBody"
            aria-expanded="true"
            aria-controls="categoryBody"
          >
            Filter by Category
          </button>
        </h2>

        <div
          id="categoryBody"
          className="accordion-collapse collapse show"
          aria-labelledby="categoryHeading"
        >
          <div className="accordion-body">
            {/* Render one checkbox per category using .map() */}
            {categories.map((c) => (
              <div key={c} className="form-check mb-1">
                {/* id on input matches htmlFor on label so clicking the label checks the box */}
                <input
                  className="form-check-input"
                  type="checkbox"
                  id={c}
                  value={c}
                  checked={selectedCategories.includes(c)}
                  onChange={handleCheckboxChange}
                />
                <label className="form-check-label" htmlFor={c}>
                  {c}
                </label>
              </div>
            ))}

            {/* Show "Clear All" only when at least one category is selected */}
            {selectedCategories.length > 0 && (
              <button
                className="btn btn-sm btn-outline-secondary mt-2 w-100"
                onClick={handleClearAll}
              >
                Clear All
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CategoryFilter;
