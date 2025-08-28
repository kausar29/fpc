import React, { useState,useEffect } from 'react'
import { CFooter } from '@coreui/react'

const TheFooter = () => {
  const [vYear, setVYear]  =useState()
  const GetYear=()=>{
    setVYear(new Date().getFullYear()) 
  }
  useEffect(() => {
    GetYear()
}, []);
  return (
    <CFooter fixed={false}>
      <div>
        <a href="http://192.168.15.3:100/#/dashboard" target="_blank" rel="noopener noreferrer">Snowtex</a>
        <span className="ml-1"> <b>&copy; {vYear} (V-0.2)</b></span>
      </div>
      <div className="mfs-auto">
        <span className="mr-1">Powered by</span>
        <a href="http://192.168.15.3:100/#/dashboard" target="_blank" rel="noopener noreferrer">Snowtex Developement Team</a>
      </div>
    </CFooter>
  )
}

export default React.memo(TheFooter)
