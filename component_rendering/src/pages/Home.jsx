import Product from "../component/Product";

const Home = () => {

  function selectProduct(productName) {
    console.log(productName);
  }

  return (
    <>
      <div>Home</div>

      <Product selectProduct={selectProduct} pdtName="Laptop" />
      <Product selectProduct={selectProduct} pdtName="Mobile" />
    </>
  );
};

export default Home; 