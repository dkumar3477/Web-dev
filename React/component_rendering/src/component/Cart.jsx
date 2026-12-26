
const Cart = ({ item }) => {
  return (
    <>
      <div className="border m-2 p-2">
        <h1 className="text-center bg-red-50 m-4 p-3">My cart Section </h1> 

        <div className="flex gap-50 p-1 m-1">
          <div className="border p-4 size-100">
            <img src="./src/assets/hero.png"/>
            <h4>ACtion</h4>
            <h3>Men Flip Flops</h3>
          </div>
          <div className="border p-4 size-50">
            <img src="./src/assets/hero.png"/>
            <p>This is second cart </p>
          </div>
          <div className="border p-4 size-50">
            <img src="./src/assets/hero.png"/>
            <p>This is third cart</p>
          </div>
        </div>

      </div>
    </>
  );
};

export default Cart;