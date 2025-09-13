import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
//import Todolist from './Todolist'
import Horkfrom from './Horkfrom'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Horkfrom/>
  </StrictMode>,
)
