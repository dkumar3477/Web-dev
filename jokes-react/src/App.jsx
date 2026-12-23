import { useEffect , useState } from "react";

const App = () => {

  const[setup, setSetup] = useState(" ");
  const[delivery, setDelivery] = useState(" ");

   const[isloading, setIsLoading] = useState(false);

   const fetchJokes = async () => {
    setIsLoading(true);

    try{
      const response = await fetch (

      );
    }

    const data = await response.json();

    setSetup (data.setup);
    setDelivery(data.delivery);

   } catch(error){

    console.log("Error Feting Jokes");
    console.log("error.message");
   }finally {
    setIsLoading(false);
    }
   };

   useEffect(()=>{
    fetchJokes();
    return () => {
      setSetup (" ");
      setDelivery(" ");
    };
   }, []);

  return (
    <>
    {isloading ? (
      <h1>Loading</h1>
    ) : (
      <div>{setup}</div>
      <div>{delivery}</div>
    )}
      <div>App</div>
    </>
  )
}

export default App;