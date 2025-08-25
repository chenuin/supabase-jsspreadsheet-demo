import {Routes, Route} from 'react-router'
import ProjectList from './pages/ProjectList.tsx'

function App() {
  return (
    <>
      <h1 className="title is-size-1">supabase + jsspreadsheet Demo</h1>
      <Routes>
        <Route index path="*" element={<ProjectList />} />
      </Routes>
    </>
  )
}

export default App
