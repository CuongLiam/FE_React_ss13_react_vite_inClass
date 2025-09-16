import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Parent from './components/Parent'
import Avatar from './components/Avatar'
import Testing from './components/eventss/testing'
import Counter from './components/state/Counter'
import InputEvent from './components/InputEvent'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* <Parent username='Alice'/>
    <Avatar person={{name : "john", img : "abc"}}
            size={120}
            onClick={() => alert("hello user")}/> */}

      <Counter/>

      <InputEvent/>
  </StrictMode>,
)
