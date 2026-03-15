import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home"
import MoviePage from "./pages/MoviePage"

function App() {
  return (
    <BrowserRouter>
     <main>
       <Routes>
          {/*Setter opp en route for hjemmesiden*/} 
          <Route path="/" element={<Home />} />

          {/*Setter opp en route for film siden med dynamisk parameter*/}
          <Route path="/:movie" element={<MoviePage />} />
       </Routes>
     </main>
    </BrowserRouter>
  )
}

export default App