import React from 'react'

const Layout = ({ children }) => {
  return (
    <div className="flex h-screen overflow-hidden">
      {children}
    </div>
  )
}

export default Layout
