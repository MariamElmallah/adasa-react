
import Footer from '../Footer/Footer';
import Navbar from './../Navbar/Navbar';
import { Outlet } from 'react-router-dom';


export default function Layout() {
  return (
    <>
      < >
        <Navbar/>
<main className='mt-20 bg-black '>
    <Outlet/>
</main>
        <Footer/>
      </>
    </>
  )
}
