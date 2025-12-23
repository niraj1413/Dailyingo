
import CategoryPage from '../categorypage/CategoryPage'
import BgAll from "../../assets/all-banner.jpg"


const AllProducts = () => {
   return (
    <div>
      <CategoryPage title ="All Products"  categories={['All']} bgImage={BgAll}/>
    </div>
  )
}

export default AllProducts

