import './App.css'

import BoardSelect from "./shared/BoardSelect/BoardSelect.tsx"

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
        </aside>
        <div className="main-container">
          <div className="header">

          </div>
        </div>
      </div>
    </>
  )
}
