import type React from 'react'
import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { Footer } from './Footer'
import { Header } from './Header'
import { usePageviews } from '../hooks/usePageviews'

export const Layout: React.FC = () => {
  const { pathname } = useLocation()
  usePageviews()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <Header />
      <main className="flex-grow-1">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
