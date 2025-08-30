import Image from "next/image";
import Link from "next/link";

export default function Home() {

  
  return (
    <div className="font-sans flex flex-col items-center min-h-screen p-8  sm:p-20 bg-gray-50">
       <div className=" flex items-center  flex-col justify-center mt-50 gap-2 ">
        <h1 className="text-4xl">Where Curiosity Meets Connection
        </h1> 
        <p className="text-md">Discover personalized learning partners and grow smarter together.</p>   
       </div>
      
        <p className="text-2xl mt-4 ">Find your Match Now</p>
       <Link href={"/match"} className="text-xl mt-2 bg-gray-800 rounded-full text-white px-10 py-2">Find Now</Link>

    </div>
  );
}
