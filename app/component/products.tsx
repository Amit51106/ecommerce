"use client";

export default function Products() {
  const products = [
    {
      id: 1,
      name: "Smart Watch",
      price: 99,
      image:
        "https://images.unsplash.com/photo-1546868871-7041f2a55e12",
    },
    {
      id: 2,
      name: "Sneakers",
      price: 79,
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    },
    {
      id: 3,
      name: "Headphones",
      price: 59,
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    },
  ];

  return (
    <section className="products">
      <h2>Featured Products</h2>

      <div className="productGrid">
        {products.map((product, index) => (
          <div className="productCard" key={index}>
            <img src={product.image} alt={product.name} />

            <h3>{product.name}</h3>
            <p>${product.price}</p>

           <button
              onClick={() => addToCart(product)}
              className="bg-black text-white px-4 py-2 rounded"
            >
              Add To Cart
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
// const addToCart = (product: any) => {

//   console.log(localStorage.getItem("currentUser"));

//   const currentUser =
//     localStorage.getItem("currentUser");

//   if (!currentUser) {

//     window.location.href = "/login";
//     return;
//   }

//   const existingCart =
//     JSON.parse(
//       localStorage.getItem(
//         `cart_${currentUser}`
//       ) || "[]"
//     );

//   const productIndex =
//     existingCart.findIndex(
//       (item: any) => item.id === product.id
//     );

//   if (productIndex !== -1) {

//     existingCart[productIndex].quantity += 1;

//   } else {

//     existingCart.push({
//       ...product,
//       quantity: 1,
//     });
//   }

//   localStorage.setItem(
//     `cart_${currentUser}`,
//     JSON.stringify(existingCart)
//   );

//   // Refresh header cart count
//   window.location.reload();
// };
const addToCart = (
  product: any
) => {

  const currentUser =
    localStorage.getItem(
      "currentUser"
    );

  if (!currentUser) {

    window.location.href =
      "/login";

    return;
  }

  const existingCart =
    JSON.parse(
      localStorage.getItem(
        `cart_${currentUser}`
      ) || "[]"
    );

  const productIndex =
    existingCart.findIndex(
      (item: any) =>
        item.id === product.id
    );

  if (productIndex !== -1) {

    existingCart[
      productIndex
    ].quantity += 1;

  } else {

    existingCart.push({
      ...product,
      quantity: 1,
    });
  }

  localStorage.setItem(
    `cart_${currentUser}`,
    JSON.stringify(existingCart)
  );

  window.location.reload();
};