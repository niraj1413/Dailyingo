import Button from "../button/Button"
import FreshFruit from "../../assets/fresh-fruits.png"

const Discount = () => {
  return (
   <section
  className="
    bg-zinc-100
    bg-no-repeat
    bg-right
    bg-contain
  "
  style={{ backgroundImage: `url(${FreshFruit})` }}
>
         <div className=" flex md:flex-row flex-col py-10 max-w-[1400px] mx-auto px-10 py-10 ">
            <span className="md:text-9xl text-6xl   text-orange-500 font-bold transform md:-rotate-90 h-fit md:self-center"> 20% </span>

            <div className="max-w-[700px]">
                <h1 className="md:text-7xl text-4xl text-zinc-800 font-bold">
                  First Order Discount 
                </h1>
                <p className="my-6 text-zinc-600">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos dicta enim debitis adipisci error, corru.impedit autem eligendi quis porro. Similique, laudantium incidunt!
                </p>

                <Button content= "Get a Discount"/>
            </div>
         </div>
    </section>
  )
}

export default Discount
