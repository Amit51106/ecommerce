export default function Categories() {
  const categories = [
    "Fashion",
    "Electronics",
    "Shoes",
    "Beauty",
    "Home Decor",
    "Accessories",
  ];

  return (
    <section className="categories">
      <h2>Shop By Category</h2>

      <div className="categoryGrid">
        {categories.map((item, index) => (
          <div className="categoryCard" key={index}>
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}