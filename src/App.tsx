import { Analytics } from '@vercel/analytics/react'
import { lazy, useMemo } from 'react'
import { HelmetProvider } from 'react-helmet-async'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import localData from '../data/data.json'
import Layout from './components/Layout'
import { ThemeProvider } from './context/ThemeContext'
import { normalizeData } from './data/normalize'
import useFirebase from './firebase/useFirebase'
import NotFound from './pages/NotFound'
import DataSourceBadge from './components/common/DataSourceBadge'

// Each page is its own chunk, so visitors only download what they open.
const Dashboard = lazy(() => import('./pages/Dashboard'))
const InterviewList = lazy(() => import('./pages/interviews/InterviewList'))
const Portfolio = lazy(() => import('./pages/portfolio/Portfolio'))
const Blog = lazy(() => import('./pages/blog/Blog'))
const BlogPage = lazy(() => import('./pages/blog/BlogPage'))
const About = lazy(() => import('./pages/about/About'))

function App() {
    // Render the bundled snapshot instantly; switch to live data if/when the database answers.
    const { data, error } = useFirebase()
    const site = useMemo(() => normalizeData(data ?? localData), [data])

    return (
        <HelmetProvider>
            <ThemeProvider>
                {import.meta.env.DEV && <DataSourceBadge live={Boolean(data)} error={error} />}
                <BrowserRouter>
                    <Routes>
                        <Route path='/' element={<Layout />}>
                            <Route
                                index
                                element={
                                    <Dashboard
                                        interviews={site.interviews}
                                        general={site.general}
                                    />
                                }
                            />
                            <Route
                                path='interviews'
                                element={
                                    <InterviewList
                                        interviews={site.interviews}
                                    />
                                }
                            />
                            <Route
                                path='portfolio'
                                element={<Portfolio projects={site.projects} />}
                            />
                            <Route
                                path='blog'
                                element={<Blog blogPosts={site.blogPosts} />}
                            />
                            <Route
                                path='blog/:id'
                                element={<BlogPage posts={site.blogPosts} />}
                            />
                            <Route
                                path='about'
                                element={<About {...site.about} />}
                            />
                            <Route path='*' element={<NotFound />} />
                        </Route>
                    </Routes>
                </BrowserRouter>
                <Analytics />
            </ThemeProvider>
        </HelmetProvider>
    )
}

export default App
