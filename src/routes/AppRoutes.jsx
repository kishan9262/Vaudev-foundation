import { lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import { MainLayout } from '../components/layout/MainLayout'

const Home = lazy(() => import('../pages/Home'))
const About = lazy(() => import('../pages/About'))
const Activities = lazy(() => import('../pages/Activities'))
const ActivityDetails = lazy(() => import('../pages/ActivityDetails'))
const Blog = lazy(() => import('../pages/Blog'))
const BlogDetails = lazy(() => import('../pages/BlogDetails'))
const Gallery = lazy(() => import('../pages/Gallery'))
const Donate = lazy(() => import('../pages/Donate'))
const Contact = lazy(() => import('../pages/Contact'))
const NotFound = lazy(() => import('../pages/NotFound'))

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="activities" element={<Activities />} />
        <Route path="activities/:slug" element={<ActivityDetails />} />
        <Route path="blog" element={<Blog />} />
        <Route path="blog/:slug" element={<BlogDetails />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="donate" element={<Donate />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
