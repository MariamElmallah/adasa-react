import { NavLink } from "react-router-dom";


export default function Navbar() {
    return (
        <>


  <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 bg-[#0a0a0a]/95 backdrop-blur-xl border-b border-transparent">
  <div className="max-w-7xl flex flex-wrap items-center justify-between mx-auto p-4">
    
    <a href="" className="flex  items-center gap-3 group">
      <div  className="relative w-12 h-12 rounded-xl overflow-hidden group-hover:scale-105 transition-all duration-300">
         <img  src="../public/logo-Nav.png"  className="w-full h-full object-cover" alt="Flowbite Logo" />
       </div>
     <div className="flex flex-col">
      <span className="text-xl font-bold bg-linear-to-r from-white to-neutral-300 bg-clip-text text-transparent">عدسة</span>
       <span className="text-xs text-orange-400/80 hidden sm:block tracking-wide">عالم التصوير الفوتوغرافي</span>
       </div>
       
       
    </a>
    <div className="inline-flex  md:order-2  space-x-3 md:space-x-0 rtl:space-x-reverse">
        <div className="hidden md:flex items-center gap-3">
               <a className="bg-[#F85000]  py-4 px-7 rounded-4xl text-md text-white hover:-translate-y-1 transition-all  hover:cursor-pointer" href="/blog" data-discover="true">ابدأ القراءة</a>
            <button className="p-3 text-neutral-500 hover:text-orange-500 hover:bg-[#161616] rounded-xl transition-all duration-300 border border-transparent hover:border-[#262626]">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg></button>
     
        </div>
     <button data-collapse-toggle="navbar-cta" type="button" className="inline-flex items-center p-2 w-9 h-9 justify-center text-sm text-body rounded-base md:hidden hover:bg-neutral-secondary-soft hover:text-heading focus:outline-none focus:ring-2 focus:ring-neutral-tertiary" aria-controls="navbar-cta" aria-expanded="false">
        <span className="sr-only">Open main menu</span>
        <svg className="w-6 h-6" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeWidth={2} d="M5 7h14M5 12h14M5 17h14" /></svg>
      </button>
    </div>
   <div className="hidden md:flex  justify-between  w-full md:w-auto md:order-1  items-center">
  <ul className="flex items-center bg-[#161616] rounded-full p-1.5 border border-[#262626]">
    <li>
    <NavLink className="px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 text-neutral-400  hover:text-white" to='' data-discover="true" aria-current="page">الرئيسية</NavLink>
   </li>
     
  
   <li>
    <NavLink className="px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 text-neutral-400  hover:text-white" to="blog"  data-discover="true">المدونة</NavLink>
  </li>
    <li>
    <NavLink className="px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 text-neutral-400 hover:text-white" to="about"  data-discover="true">من نحن</NavLink>
 
 </li>
  </ul>
  </div>

    </div>
 
</nav>
          













        </>
    )
}
