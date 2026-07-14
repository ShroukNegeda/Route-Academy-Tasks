export default function Tabs({ categories, active, onSelect }) {
  return (
    <div className="flex flex-wrap gap-4">
      <button
        onClick={() => onSelect("All")}
        className={`px-6 py-2 rounded-full border 
        ${active === "All" ? "bg-black text-white" : "bg-white"}`}
      >
        All
      </button>

      {categories.map(cat => (
        <button
          key={cat.idCategory}
          onClick={() => onSelect(cat.strCategory)}
          className={`px-6 py-2 rounded-full border 
          ${active === cat.strCategory ? "bg-black text-white" : "bg-white"}`}
        >
          {cat.strCategory}
        </button>
      ))}
    </div>
  );
}
