"use client";

import { useState } from "react";
import RecipeCard from "./RecipeCard";
import type { Recipe } from "../data/recipes";

// Client component: a search box that filters the recipe grid live.
export default function RecipeGrid({ recipes }: { recipes: Recipe[] }) {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();

  const visibleRecipes = recipes.filter((recipe) => {
    const searchableText = `${recipe.title} ${recipe.cuisine}`.toLowerCase();
    return searchableText.includes(normalizedQuery);
  });

  return (
    <>
      <div className="search">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search recipes or cuisines…"
          aria-label="Search recipes"
        />
      </div>

      {visibleRecipes.length === 0 ? (
        <p className="empty" role="status">
          No recipes match “{query}”. Try another search.
        </p>
      ) : (
        <div className="grid">
          {visibleRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
    </>
  );
}

