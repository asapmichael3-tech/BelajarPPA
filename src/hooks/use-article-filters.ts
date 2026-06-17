"use client";

import { useState } from "react";

export function useArticleFilters() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("newest");

  return {
    query,
    category,
    sort,
    setQuery,
    setCategory,
    setSort
  };
}
