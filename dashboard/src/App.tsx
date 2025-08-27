import './App.css'
import './index.css'

// Pages
import MyApp from './pages/MyApp'

// React route dom
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
const App = () => {
  return (
    <Router>
      <Routes>
        {/* <Route path="/" element={<div className="text-center text-2xl"> Welcome to the Dashboard </div>} /> */}
        <Route path="/" element={<MyApp />} />
      </Routes>
    </Router>
  )
}

export default App;
