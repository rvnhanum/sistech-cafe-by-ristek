import Image from "next/image";
export default function Home() {
  return (
  
      <div className="min-h-screen flex flex-col bg-[#F5F5F5]">
      
      {/* navbar */}
      <header className="flex items-center justify-between px-8 py-5 border-b-2 border-gray-200 bg-white">
        
        {/* logo sistech*/}
        <div className="text-xl font-bold text-pink-400 tracking-wide uppercase">
          SISTECH CAFE
        </div>

        {/* navigasi */}
        <div className="flex items-center gap-8">
          
          {/* teks */}
          <nav className="flex gap-6 text-sm font-semibold text-gray-800">
            <a href="#" className="hover:text-pink-400 cursor-pointer">Menu</a>
            <a href="#" className="hover:text-pink-400 cursor-pointer">About Us</a>
            <a href="#" className="hover:text-pink-400 cursor-pointer">Promo</a>
          </nav>
          
          {/* tombol login */}
          <button className="bg-pink-400 hover:bg-pink-500 text-white px-6 py-2 rounded-md font-medium transition-all">
            Login
          </button>

        </div>

      </header>

      {/* KONTEN */}
     <main className="flex-grow flex flex-col items-center justify-center p-8 text-center">
        
        {/* headline */}
        <section className="min-h-screen flex flex-col items-center justify-center w-full bg-[#F5F5F5] p-8 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-pink-400 mb-2 uppercase tracking-wide">
          SISTECH CAFE
        </h1>

        {/* sub headline */}
        <p className="text-gray-600 font-medium mb-8 text-lg md:text-xl">
          Local Coffee brewed by Extraordinary Women in Indonesia
        </p>
        
        {/* see our menu */}
        <button className="bg-pink-400 hover:bg-pink-500 text-white px-8 py-3 rounded-md transition-all">
          See our Menu
        </button>
        </section>

        <section className="min-h-screen flex flex-col items-center justify-center w-full bg-[#F5F5F5] p-8 text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-pink-400 mb-2 uppercase tracking-wide">
          About Us
          
        </h1>
        </section>

        <section className="min-h-screen flex flex-col items-center justify-center w-full bg-[#F5F5F5] p-8 text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-pink-400 mb-2 uppercase tracking-wide">
          Menu Page
          
        </h1>
        </section>

        <section className="min-h-screen flex flex-col items-center justify-center w-full bg-[#F5F5F5] p-8 text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-pink-400 mb-2 uppercase tracking-wide">
          Promo
          
        </h1>
        </section>
    </main>

      {/*FOOTER*/}
        <footer className="bg-pink-400 text-white py-10 flex flex-col items-center justify-center">
        <div className="flex gap-3 mb-4">
          
          {/* ikon ig x wa */}
          <Image 
           src="/ig.png" 
            alt="Ikon Custom" 
            width={36} 
            height={36} 
            className="cursor-pointer hover:opacity-80 transition-opacity object-contain"/>

          <Image 
           src="/x.png" 
            alt="Ikon Custom" 
            width={36} 
            height={36} 
            className="cursor-pointer hover:opacity-80 transition-opacity object-contain"/>

            <Image 
           src="/wa.png" 
            alt="Ikon Custom" 
            width={36} 
            height={36} 
            className="cursor-pointer hover:opacity-80 transition-opacity object-contain"/>

        </div>

        {/* Footer */}
        <p className="text-sm tracking-wide">
          Made with Love by Revana
        </p>

      </footer>
</div>
  );
} 