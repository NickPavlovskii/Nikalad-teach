import { Header } from '@/widgets/header'
import { Sidebar } from '@/widgets/sidebar'
import { AppRouter } from '@/app/router'

export function App() {
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="app-shell__main">
        <Header />
        <div className="app-shell__content">
          <AppRouter />
        </div>
      </div>
    </div>
  )
}
