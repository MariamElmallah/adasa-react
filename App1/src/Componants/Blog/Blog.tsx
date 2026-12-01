


import { useState } from 'react'
import Posts from './../Posts/posts.json'
import { Link } from 'react-router-dom'



export default function Blog() {
    const [selectedGategory,setSelectedGategory]=useState("all")
    const [search,setSearch]=useState("")
    const [view,setView]=useState("grid")
    const [currantPage,setCurrantPage]=useState(1)
    const fileredPosts= Posts.posts.filter((post)=>(
(selectedGategory==="all" || post.category==selectedGategory) && post.title.toLowerCase().includes(search.toLocaleLowerCase())  ))
const pagePost=fileredPosts.filter((post)=>post.id>(currantPage-1)*5 && post.id<=currantPage*5)
  return (
    <>
    
      <div className="min-h-screen bg-[#0a0a0a]">
        <div className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 bg-[#0a0a0a]" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(38,38,38,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(38,38,38,0.5)_1px,transparent_1px)] bg-size-[60px_60px]" />
          <div className="absolute inset-0 ">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl" /></div>
            <div className="relative  max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <span className="section-label bg-amber-900 px-4 py-2.5 rounded-3xl border border-orange text-orange-500 inline-flex items-center gap-2 mb-6">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                  </svg>مدونتنا</span>
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"> استكشف 
                    <span className=" ms-4 text-orange-600">مقالاتنا</span></h1>
                    <p className="text-xl text-neutral-400 max-w-2xl mx-auto">اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث</p>
                    </div></div>
      </div>

  <div className="sticky mb-24 top-20 z-40 bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-[#262626]">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
      <div className="relative  md:w-80">
        <input onChange={(e)=>(setSearch(e.target.value))}  placeholder="ابحث في المقالات..." className=" focus:border-orange text-white bg-[#161616] border border-[#262626] w-full px-5 py-3 pr-12" type="text" value={search}  />
        <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <button onClick={()=>setSelectedGategory("all")} className= {selectedGategory==="all"? "px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 active":"px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 bg-[#161616] text-neutral-400 border border-[#262626] hover:border-orange-500/30"}>جميع المقالات</button>
        {Posts.categories.map((cat)=>(
           <button key={cat.name} onClick={()=>setSelectedGategory(cat.name)}  className={selectedGategory===cat.name? "px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 active":"px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 bg-[#161616] text-neutral-400 border border-[#262626] hover:border-orange-500/30"}>{cat.name}</button>
        
        ))}

      </div>
    </div>
  </div>
</div>

<div className="mb-8 flex items-center justify-between">
  <p className="text-neutral-400">عرض 
    <span className="font-bold text-white">{fileredPosts.length}</span> مقالات
  </p>
  <div className="flex items-center gap-2">
    <div className="flex items-center bg-[#161616] border border-[#262626] rounded-xl p-1">
      <button onClick={()=>(setView("grid"))} className= {view=="grid"? "p-2 rounded-lg transition-all duration-300 bg-orange-500 text-white" :"p-2 rounded-lg transition-all duration-300 text-neutral-400 hover:text-white"}title="عرض شبكي">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
        </svg></button>
      <button onClick={()=>(setView("list"))}  className= {view=="list"? "p-2 rounded-lg transition-all duration-300 bg-orange-500 text-white" :"p-2 rounded-lg transition-all duration-300 text-neutral-400 hover:text-white"} title="عرض قائمة">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
    </div>
  </div>
</div>

<div  className={view==="grid"? "grid md:grid-cols-2 lg:grid-cols-3 gap-8":"flex flex-col gap-6"}>
  {pagePost.length===0? 
  (<div className="text-center py-20">
  <div className="w-24 h-24 bg-[#161616] border border-[#262626] rounded-full flex items-center justify-center mx-auto mb-6">
    <svg className="w-12 h-12 text-neutral-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z">
      </path>
    </svg>
  </div>
  <h3 className="text-2xl font-bold text-white mb-3">لا توجد مقالات</h3>
  <p className="text-neutral-400 mb-6">حاول تعديل البحث أو الفلتر للعثور على ما تبحث عنه.</p>
  <button className="bg-orange border border-black text-white p-5 rounded-2xl inline-flex items-center gap-2">
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15">
      </path>
    </svg>إعادة تعيين الفلاتر</button></div>):
   (pagePost.map((post )=>(<article key={post.id} className="group  rounded-2xl card   overflow-hidden" style={{animationDelay: '0ms'}}>
<Link className="block" to={`/blog/${post.slug}`} data-discover="true">
<div className="relative h-52 overflow-hidden">
  <img alt="إتقان تصوير الساعة الذهبية: دليل شامل" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" src={post.image} />
  <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
  <div className="absolute top-4 right-4">
    <span className="px-3 py-1 bg-[#0a0a0a]/80 backdrop-blur-sm text-white text-xs font-semibold rounded-full border border-[#333333]">{post.category}</span>
    </div>
    </div>
    <div className="p-6 bg-slate-950">
      <div className="flex items-center gap-3 text-sm text-neutral-500 mb-3">
        <span className="flex items-center gap-1">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            {post.readTime}</span><span className="w-1 h-1 bg-neutral-600 rounded-full" />
            <span>{post.date}</span></div>
            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-orange-500 transition-colors duration-300 line-clamp-2 leading-tight">{post.title}</h3>
            <p className="text-neutral-400 mb-5 line-clamp-2 text-sm leading-relaxed"> {post.excerpt}</p>
            <div className="flex items-center justify-between pt-4 border-t border-[#262626]">
              <div className="flex items-center gap-3">
                <img alt="سالم أحمد" className="w-9 h-9 rounded-full object-cover ring-2 ring-[#262626]" src={post.author.avatar} /><div>
                  <p className="text-sm font-medium text-white">{post.author.name}</p>
                  <p className="text-xs text-neutral-500">{post.author.role}</p>
                  </div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-orange-500/10 flex items-center justify-center group-hover:bg-orange-500 transition-colors duration-300 border border-orange-500/20 group-hover:border-transparent">
                  <svg className="w-4 h-4 text-orange-500 group-hover:text-white transition-colors duration-300 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                  </div>
                  </div>
                  </div>
                  </Link>
                  </article>)))
}

</div>
<div className="flex justify-center items-center gap-2 mt-12">
  <button disabled className="p-3 rounded-xl border transition-all duration-300 bg-[#0a0a0a] border-[#262626] text-neutral-600 cursor-not-allowed">
    <svg className="w-5 h-5 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
      </button><div className="flex items-center gap-1">
        <button onClick={()=>setCurrantPage(1)} className= {currantPage==1?"min-w-11 h-11 rounded-xl text-sm font-medium transition-all duration-300 bg-linear-to-r from-orange-500 to-orange-600 text-white":"min-w-11 h-11 rounded-xl text-sm font-medium transition-all duration-300 bg-[#161616] text-neutral-400 border border-[#262626] hover:border-orange-500/50 hover:text-white"}>1</button>
        <button onClick={()=>setCurrantPage(2)} className={currantPage==2?"min-w-11 h-11 rounded-xl text-sm font-medium transition-all duration-300 bg-linear-to-r from-orange-500 to-orange-600 text-white":"min-w-11 h-11 rounded-xl text-sm font-medium transition-all duration-300 bg-[#161616] text-neutral-400 border border-[#262626] hover:border-orange-500/50 hover:text-white"}>2</button>
        <button onClick={()=>setCurrantPage(3)} className={currantPage==3?"min-w-11 h-11 rounded-xl text-sm font-medium transition-all duration-300 bg-linear-to-r from-orange-500 to-orange-600 text-white":"min-w-11 h-11 rounded-xl text-sm font-medium transition-all duration-300 bg-[#161616] text-neutral-400 border border-[#262626] hover:border-orange-500/50 hover:text-white"}>3</button>
        <button onClick={()=>setCurrantPage(4)} className={currantPage==4?"min-w-11 h-11 rounded-xl text-sm font-medium transition-all duration-300 bg-linear-to-r from-orange-500 to-orange-600 text-white":"min-w-11 h-11 rounded-xl text-sm font-medium transition-all duration-300 bg-[#161616] text-neutral-400 border border-[#262626] hover:border-orange-500/50 hover:text-white"}>4</button>
        <button onClick={()=>setCurrantPage(5)} className={currantPage==5?"min-w-11 h-11 rounded-xl text-sm font-medium transition-all duration-300 bg-linear-to-r from-orange-500 to-orange-600 text-white":"min-w-11 h-11 rounded-xl text-sm font-medium transition-all duration-300 bg-[#161616] text-neutral-400 border border-[#262626] hover:border-orange-500/50 hover:text-white"}>5</button>
        </div>
        <button className="p-3 rounded-xl border transition-all duration-300 bg-[#161616] border-[#262626] text-white hover:border-orange-500/50 hover:bg-[#1a1a1a]">
        <svg className="w-5 h-5 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </button>
          </div>
          <p className="text-center text-neutral-500 mt-4 text-sm">صفحة 1 من 5</p>

    </>
  )
}
