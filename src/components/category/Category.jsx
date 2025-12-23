import Heading from "../heading/Heading"
import fruitsCat from "../../assets/fruits-and-veggies.png"
import dairyCat from "../../assets/dairy-and-eggs.png"
import seaFoodCat from "../../assets/meat-and-seafood.png"
import { Link } from "react-router-dom"


 export const category = [
  {
     id:1, 
     title:"fruits & veggies",
     description:"Fresh , organic produc sourced  daily from local farmers . Explore the wide range of seasonal friuts and crisp vegetable",
     image:fruitsCat,
     path: "/fruits",
 },
  {
     id:2,
     title:"Dairy  & Eggs",
     description:" WholeSome dairy productrs and free range eggs . From creamy milk and yougut to artisnal cheese  ",
     image:dairyCat,
      path: "/dairy",
 },
  {
     id:3,
     title:"Meat & Seafood",
     description:"High-quality, reasposily sourced  meat and seafood . choose  from the fresh  cuts , marinated options and more",
     image:seaFoodCat,
     path: "/meat-seafood",
 },

]
const Category = () => {
const renderCards = category.map((card) => (
  <div key={card.id} className="flex-1 basis-[300px]">

    {/* Card Image */}
    <div className="w-full min-h-[30vh] relative -mb-10">
      <img
        src={card.image}
        alt={card.title}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-52"
      />
    </div>

    {/* Card Content */}
    <div className="bg-zinc-100 pt-20 p-8 rounded-xl text-center">
      <h3 className="text-zinc-800 text-3xl font-bold">
        {card.title}
      </h3>
      <p className="text-zinc-600 mt-3 mb-9">
        {card.description}
      </p>
  
      <Link to={card.path} className=" bg-gradient-to-b   from-orange-300   to-orange-500 
        md:text-lg text-md text-white  py-3  px-8  rounded-lg  transition-all 
        duration-300  ease-in-out  hover:scale-105   hover:from-orange-600 cursor-pointer">
          See All
        </Link>
      </div>

  </div>
));

  return (
    <section>
        <div className="max-w-[1400px] mx-auto py-20 px-10">
           <Heading highlight ="Shop" heading= "by Category"/>
           {/*categories card */}
       <div className="flex flex-wrap gap-10 md:mt-15 mt-7">
        {renderCards}
       </div>

        </div>
    </section>
  )
}

export default Category
