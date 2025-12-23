 import Grocery from "../../assets/grocery.png"
import Button from "../button/Button"
const Hero = () => {
  return (
    <section>
      <div className=" flex max-w-[1400px] min-h-screen mx-auto px-10 md:flex-row flex-col items-center md:pt-25 pt-30">
        {/*Hero content*/}
         <div className="flex-1">
            <span className="bg-orange-100 text-orange-500 text-lg py-2 px-5  rounded-full">Export High Quality...</span>
            <h1 className="md:text-7xl/20 text-5xl/14 font-bold mt-4">
              Tasty Organic 
              <span className="text-orange-500 px-2">Fruits</span> &  
              <span className="text-orange-500 px-2">Veggies</span> <br/>
              In Your City 
            </h1>
            <p className="text-zinc-800 md:text-lg  text-md max-w-[530px] mt-5 mb-10">
              Bred for high content of benefical substance. Our product are all fresh and healthy 
            </p>
            <Button content="Shop Now"/>
         </div>
         {/*hero image*/}
          <div className="flex-1">
             <img src={Grocery} alt="Hero Image" />
          </div>
      </div>
    </section>
  )
}

export default Hero
