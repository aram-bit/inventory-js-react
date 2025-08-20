const Filter = ({
  onSort,
  onSearch,
  sort,
  searchValue,
  categories,
  selectedCategory,
  onSelectCategory,
}) => {
  return (
    <div className="space-y-6">
      {/* Search */}
      <div className="flex items-center justify-between">
        <label htmlFor="search-input" className="text-slate-500 text-lg">
          Search
        </label>
        <input
          value={searchValue}
          onChange={onSearch}
          type="text"
          name="search-input"
          id="search-input"
          placeholder="Search by title..."
          className="bg-transparent w-2/3 rounded-xl border border-slate-500 px-3 py-1 text-slate-400 focus:outline-none focus:ring focus:ring-slate-400"
        />
      </div>

      {/* Sort by Date */}
      <div className="flex items-center justify-between">
        <label htmlFor="sort-products" className="text-slate-500 text-lg">
          Sort
        </label>
        <select
          name="sort-products"
          id="sort-products"
          className="bg-transparent w-2/3 text-slate-400 rounded-xl border border-slate-500 px-3 py-1"
          value={sort}
          onChange={onSort}
        >
          <option className="bg-slate-700 text-slate-300" value="">
            Default
          </option>
          <option className="bg-slate-700 text-slate-300" value="latest">
            Latest
          </option>
          <option className="bg-slate-700 text-slate-300" value="oldest">
            Oldest
          </option>
        </select>
      </div>

      {/* Filter by Category */}
      <div className="flex items-center justify-between">
        <label htmlFor="sort-categories" className="text-slate-500 text-lg">
          Category
        </label>
        <select
          name="sort-categories"
          id="sort-categories"
          className="bg-transparent w-2/3 text-slate-400 rounded-xl border border-slate-500 px-3 py-1"
          value={selectedCategory}
          onChange={onSelectCategory}
        >
          <option className="bg-slate-700 text-slate-300" value="">
            All categories
          </option>
          {categories.map((c) => (
            <option
              className="bg-slate-700 text-slate-300"
              value={c.title}
              key={c.id || c.title}
            >
              {c.title}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default Filter;
