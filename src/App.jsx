import { useState } from 'react'
import { useEffect } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setError("");
    alert("Form submitted successfully!");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Email"
      />

      <input
        type="password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        placeholder="Password"
      />

      {error && <p>{error}</p>}

      <button type="submit">Login</button>
    </form>
  );
}

function MarketplaceSearch() {
  const [search, setSearch] = useState("");

  const products = [
    "Laptop",
    "Mouse",
    "Keyboard",
    "Monitor",
    "Headphones"
  ];

  const filteredProducts = products.filter(product =>
    product.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div>
      <h1>Marketplace</h1>

      <input
        type="text"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search products..."
      />

      <ul>
        {filteredProducts.map(product => (
          <li key={product}>{product}</li>
        ))}
      </ul>

      {filteredProducts.length === 0 && (
        <p>No products found.</p>
      )}
    </div>
  );
}

function Welcome() {
    function handleClick() {
      alert("welcome to our marketplace!");
    }
    return (
      <button onClick={handleClick}>Click Me</button>
    )

}



function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getProducts() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "https://dummyjson.com/products"
        );

        if (!response.ok) {
          throw new Error("Failed to load products");
        }

        const data = await response.json();

        setProducts(data.products);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    getProducts();
  }, []);

  if (loading) {
    return <p>Loading products...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <div>
      <h1>Marketplace Products</h1>

      {products.map(product => (
        <div key={product.id}>
          <h2>{product.title}</h2>
          <p>${product.price}</p>
        </div>
      ))}
    </div>
  );
}




function ProductCard({ product }) {
  const[add, addTo] = useState(0)
  const [like, setLike] = useState(90)
  return (
    <div>
      <h2>{product.name}</h2>
      <p>Price: ${product.price}</p>
      <p>Like: {like}</p>
      <p>add to cart: {add}</p>

      {product.inStock ? (
        <p>In Stock</p>
      ) : (
        <p>Out of Stock</p>
      )}

      {product.discount && (
        <p>Special Discount!</p>
      )}
      <button  onClick={() => addTo(add + 1)}>Add to Cart</button><br />
      <button  onClick={() => setLike(like + 1)}>Likes</button>
    </div>
  );
}

function ProductList() {
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 900,
      inStock: true,
      discount: true
    },
    {
      id: 2,
      name: "Mouse",
      price: 25,
      inStock: true,
      discount: false
    },
    {
      id: 3,
      name: "Keyboard",
      price: 50,
      inStock: false,
      discount: true
    }
  ];
  return (
    <div>
      <h1>Marketplace</h1>
      {products.map(product => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}
    </div>
  );
}

function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <h2>Cart: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Add Product</button>
      <button onClick={() => setCount(Math.max(0, count - 1))}> Delete Product</button>
    </div>
  )  
}

function App() {
  
  return (
    <div>
      <MarketplaceSearch />
      <LoginForm /><br /><br /><hr />
      <Welcome />
      <ProductList /><br /><hr /> 
      <Counter /><br />
      <Products />
    </div>
  );
} 
export default App;
