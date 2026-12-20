import './App.css'

import BoardSelect from "./shared/BoardSelect/BoardSelect.tsx"

import { Sun, Moon, EyeOff } from 'lucide-react';

export default function App() {

  return (
    <>
      <div className="app-shell">
        <aside className="sidebar">
          <div className="nav-container">
            <img src="/src/assets/kaban.jpg" className='sidebar-logo'/>
            <a className="sidebar-link" href="/">kanban</a>
          </div>
          <div className="board-select_content">
            <span className="select-title">All boards ({8})</span>
            <div className="board-select__container">
              <BoardSelect label={"Platform Launch"}/>
              <BoardSelect label={"Marketing Plan"}/>
              <BoardSelect label={"Roadmap"}/>
              <BoardSelect label={"+Create New Board"} secondary={true}/>
            </div>
          </div>
          <div className="day-night">
            <Sun color="#828fa3" fill="#828fa3" size={26} />
            <label className="theme-select">
              <input type="checkbox" />
              <span className="toggle-thumb" />
            </label>
            <Moon color="#828fa3" fill="#828fa3" size={26} />
          </div>
          <button className="hide-sidebar">
            <EyeOff color="#828fa3" size={26} />
            <span className="hide-label">Hide Sidebar</span>
          </button>
        </aside>
        <div className="main-container">
          <div className="header">

          </div>
        </div>
      </div>
    </>
  )
}
