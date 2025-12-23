
import BgDairy from "../../assets/dairy-banner.jpg"
import CategoryPage from '../categorypage/CategoryPage'
const Dairy = () => {
  return (
    <div>
      <CategoryPage title ="Dairy" bgImage={BgDairy} categories={['Dairy']}/>
    </div>
  )
}

export default Dairy
