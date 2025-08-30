import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="bg-purple-100">
      <section className="grid grid-cols-2 h-[50vh] ">

        <div className="flex justify-center items-center flex-col">
          <p className="text-3xl font-bold">Your url shorten</p>
          <p>We are the best url shorten app in next js</p>
          <div className='gap-3 flex mt-2'>
            <button className='bg-purple-400 shadow-lg rounded-lg font-bold p-3 py-1 text-white '><Link href="/shorten">Try Now</Link></button>
            <button className='bg-purple-400 shadow-lg rounded-lg font-bold p-3 py-1 text-white'><a href="https://github.com/kashifwatto/urlshortner" target='_blank'>GitHub</a></button>
          </div>
        </div>
        <div className="flex justify-start relative">
          <Image src={"/vector.jpg"} alt="vector image" fill={true} />

        </div>

      </section>
    </main>
  );
}
