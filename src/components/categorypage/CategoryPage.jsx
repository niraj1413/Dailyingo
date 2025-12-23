import Banner from "../Banner/Banner"
import { ProductList } from "../productList/ProductList"
 
  import Card from "../card/Card";

const CategoryPage = ({title,bgImage,categories=[]}) => {

   let filteredItem = categories.includes('All')?ProductList:ProductList.filter((item)=>(
    categories.includes(item.category)
   ))

   const renderProducts = filteredItem.map((product) => (
            <Card
              key={product.id}
              image={product.image}
              title={product.title}
              price={product.price}
            />));
  return (
    <div>
       <Banner title ={title} bgImage={bgImage}/>

         <div className=" max-w-[1400px] mx-auto px-10 grid grid-cols-1  sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-12">
          {renderProducts}
          
        </div>
    </div>
  )
}

export default CategoryPage
