import Home from "./components/home/Home";
import Fruits from "./components/Fruits/Fruits";
import "./App.css";

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Dairy from "./components/Dairy/Dairy";
import MeatSeaFood from "./components/MeatSeaFood/MeatSeaFood";
import AllProducts from "./components/Allproducts/AllProducts";
import Layout from "./components/Layout/Layout";
import About from "./components/about/About";
import ProcessNav from "./components/process/ProcessNav";
import ContactUs from "./components/contactUs/ContactUs";
const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children:[

         {
      path: "/",
      element: <Home/>,
    },
    {
  path: "/contact",
  element: <ContactUs />,
},

    {
          path: "/about",
          element: <About />,
         },
      
         {
       path: "/process",
      element: <ProcessNav />,
    },

        {
      path: "/fruits",
      element: <Fruits />,
    },
     {
      path: "/dairy",
      element: <Dairy/>,
    },
     {
      path: "/meat-seafood",
      element: <MeatSeaFood />,
    },
    {
      path: "/allproducts",
      element: <AllProducts />,
    },
  ]
  
    },
    
  ]);
  return <RouterProvider router={router} />;
};

export default App;
