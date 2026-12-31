
import { Link } from "react-router-dom";
import { CiLight } from "react-icons/ci";
import { CiDark } from "react-icons/ci";
import {useTheme} from "../cotext/ThemeContext";


const Header = () => {
  const {isDark , setIsDark} = useTheme();
  console.log(isDark);
  
  return (
    <>
      <div className="bg-green-500 px-10 py-2 flex justify-between items-center">
        <Link to={"/"} className="text-2xl font-bold">
          My Store
        </Link>

        <div className="flex gap-5">
          <Link to={"/products"}>Products</Link>
          <Link to={"/add-product"}>Add Product</Link>
        </div>

        <div className="flex gap3 items-center border px-2 rounded-full">
          <div className="absolute border-">

          </div>
            <ciLight/>
            <CiDark/>

        </div>
       
      </div>
    </>
  );
};

export default Header;