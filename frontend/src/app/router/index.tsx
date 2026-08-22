import { Route, Routes } from 'react-router-dom'
import { BookmarksPage } from '@/pages/bookmarks'
import { DirectionPage } from '@/pages/direction'
import { HomePage } from '@/pages/home'

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/bookmarks" element={<BookmarksPage />} />
      <Route path="/directions/:slug" element={<DirectionPage />} />
    </Routes>
  )
}
