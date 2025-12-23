
import Category from '../category/Category'
import Customer from '../customer/Customer'
import Footer from '../footer/Footer'
import Discount from '../discount/Discount'
import Hero from '../hero/Hero'
import Navbar from '../navbar/Navbar'
import Process from '../process/Process'
import Product from '../products/Product'
import Values from '../values/Values'

const Home = () => {
  return (
    <div>
   
      <Hero/>
      <Category/>
      <Values/>
    <Product/>
    <Discount/>
    <Process/>
    <Customer/>
    
    </div>
  )
}

export default Home
