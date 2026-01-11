import { useState } from "react";
import Header from "./layout/Header";
import Sidebar from "./layout/Sidebar";

import ProductList from "./components/ProductList/ProductList";
import ProductDetail from "./components/ProductDetail/ProductDeatil";

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <>
      <Header />

      <div className="app-shell">
        <Sidebar />

        <main className="main-content">
          {selectedProduct ? (
            <ProductDetail
              product={selectedProduct}
              onBack={() => setSelectedProduct(null)}
            />
          ) : (
            <ProductList onSelectProduct={setSelectedProduct} />
          )}
        </main>
      </div>
    </>
  );
}

export default App;
