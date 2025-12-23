import BgFruits from "../../assets/fruits-banner.jpg"
import CategoryPage from '../categorypage/CategoryPage'

const Fruits = () => {
  return (
    <div>
         <CategoryPage title="Fruits & Veggies "  categories={['Fruits' ,'Vegetables']} bgImage = {BgFruits}/>
    </div>
  )
}

export default Fruits
