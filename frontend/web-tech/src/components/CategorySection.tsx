import type { Category } from "../types";

const categories: Category[] = [
  { id: 1, name: "Mobiles", icon: "📱" },
  { id: 2, name: "Laptops", icon: "💻" },
  { id: 3, name: "Audio", icon: "🎧" },
  { id: 4, name: "Wearables", icon: "⌚" },
  { id: 5, name: "Accessories", icon: "🎮" },
  { id: 6, name: "Home Tech", icon: "🔊" },
];

const CategorySection = () => {
  return (
    <section className="container section-padding">

      <div className="section-heading">
        <h2>Shop by Category</h2>
        <a href="#products">View All →</a>
      </div>

      <div className="row g-3">

        {categories.map((category) => (
          <div
            className="col-6 col-sm-4 col-md-3 col-lg-2"
            key={category.id}
          >
            <div className="category-card">

              <div className="category-icon">
                {category.icon}
              </div>

              <h6>{category.name}</h6>

            </div>
          </div>
        ))}

      </div>
    </section>
  );
};

export default CategorySection;