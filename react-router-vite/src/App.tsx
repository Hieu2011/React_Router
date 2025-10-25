import { Toaster } from 'sonner'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import NotFound from '~/pages/NotFound'
import Index from '~/pages/Index'
import { SmoothCursor } from '~/components/ui/smooth-cursor'

function App() {
  return (
    <div className='cursor-none'>
      <SmoothCursor />
      <Toaster />
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Index />} />
          <Route path='*' element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
