type Product = {
  name: string;
  price: string;
  image: string;
};

type ProductCardProps = {
  product: Product;
  onAddToCart?: () => void;
};

export default function ProductCard({
  product,
  onAddToCart,
}: ProductCardProps) {
  return (
    <div className="productCard">
      <img src={product.image} alt={product.name} />

      <h3>{product.name}</h3>
      <p>{product.price}</p>

      <button
        className="btn primaryBtn"
        onClick={onAddToCart}
      >
        Add to Cart
      </button>
    </div>
  );
}