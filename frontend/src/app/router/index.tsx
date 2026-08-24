import { Route, Routes } from 'react-router-dom'
import { BankPage } from '@/pages/bank'
import { CompaniesPage } from '@/pages/companies'
import { CompanyPage } from '@/pages/company'
import { DirectionPage } from '@/pages/direction'
import { DirectionStackPage } from '@/pages/direction-stack'
import { HomePage } from '@/pages/home'
import { KnowledgeArticlePage } from '@/pages/knowledge-article'
import { KnowledgeArticlesPage } from '@/pages/knowledge-articles'
import { KnowledgeVideoPage } from '@/pages/knowledge-video'
import { KnowledgeVideosPage } from '@/pages/knowledge-videos'
import { NotFoundPage } from '@/pages/not-found'

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/bank" element={<BankPage />} />
      <Route path="/companies" element={<CompaniesPage />} />
      <Route path="/companies/:slug" element={<CompanyPage />} />
      <Route path="/knowledge/articles" element={<KnowledgeArticlesPage />} />
      <Route path="/knowledge/articles/:slug" element={<KnowledgeArticlePage />} />
      <Route path="/knowledge/videos" element={<KnowledgeVideosPage />} />
      <Route path="/knowledge/videos/:slug" element={<KnowledgeVideoPage />} />
      <Route path="/directions/:direction" element={<DirectionPage />} />
      <Route path="/directions/:direction/:stack" element={<DirectionStackPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
