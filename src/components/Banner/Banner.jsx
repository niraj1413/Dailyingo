
const Banner = ({title,bgImage}) => {
  return (
    <div className="bg-zinc-400 h-[50vh] mt-25 flex justify-center items-center bg-center bg-cover relative" style={{backgroundImage:`url(${bgImage})`}}>
        <h1 className="md:text-5xl text-2xl text-zinc-800  bg-white index-20 p-5 rounded-xl  font-bold ">
          {title}
        </h1>
        <div className="bg-black/20 absolute inset-0" ></div>
    </div>
  )
}

export default Banner
