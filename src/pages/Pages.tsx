import React from 'react'
import page from './page'
import { Link, NavLink, Outlet } from 'react-router-dom'

const Pages = () => {
    const pages = [1,2,3,4,5]
  return (
    <>
    <div className="col-md-12 row">
    <div className='col-md-2'>
        {pages.map((page) => {
             return <NavLink key={page} to={`/pages/${page}`}
             className={({isActive})=>{return isActive? 'text-primary':'text-dark'}}>
         <div>
                   Page
                {page}
         </div>
                </NavLink>
        })}
 
    </div>
    <div className='col-md-10'>  <Outlet /></div>
    </div>
    </>
  )
}

export default Pages
