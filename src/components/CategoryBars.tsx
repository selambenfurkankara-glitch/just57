type Category = {
  name: string;
  count: number;
  percentage: number;
};

export function CategoryBars({ categories }: { categories: Category[] }) {
  return (
    <div className="rounded-[28px] border border-line bg-white/70 p-5 shadow-soft backdrop-blur">
      <div className="flex items-center justify-between">
        <h2 className="text-[15px] font-semibold tracking-normal text-ink">Categories</h2>
        <p className="text-[13px] font-medium text-ink/42">Strongest: Focus</p>
      </div>

      <div className="mt-5 space-y-4">
        {categories.map((category) => (
          <div key={category.name}>
            <div className="flex items-center justify-between text-[13px]">
              <span className="font-semibold text-ink">{category.name}</span>
              <span className="font-medium text-ink/42">{category.count}</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-mist">
              <div
                className="h-full rounded-full bg-ink transition-all duration-700"
                style={{ width: `${category.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
