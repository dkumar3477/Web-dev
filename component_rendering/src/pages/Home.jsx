import Product from "../component/product";

const Home = () => {

   function selectproduct(productName) {
     console.log(productName);
   }


    return (
        <> 
         <div>Home</div>
          <product selectproduct = {selectproduct} pdtName="Laptop" />
           <product selectproduct = {selectproduct} pdtName="Mobile" />
        </>
    );
};

export default Home;