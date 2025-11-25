import React from 'react'
import {Header, Footer,Home,About,Contact} from './components'
import { Outlet } from 'react-router-dom'


function Layout() {
  return (
    <>  
        <Header />
        <Outlet />
        <Footer />
    </>
  )
}

export default Layout