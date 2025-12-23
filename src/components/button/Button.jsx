

const Button = (props) => {
  return (
    <button 
      className="
        bg-gradient-to-b 
        from-orange-300 
        to-orange-500 
        md:text-lg 
        text-md
        text-white 
        py-3 
        px-8 
        rounded-lg 
        transition-all 
        duration-300 
        ease-in-out
        hover:scale-105 
        hover:from-orange-600
        cursor-pointer
      "
    >
      {props.content}
    </button>
  )
}

export default Button
