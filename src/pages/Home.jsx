import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard"

const API_KEY = "a1136a18"

function Home(){
    //setter usestate for både filmer å vise samt brukerens søk
    const [movies, setMovies] = useState([])
    const [search, setSearch] = useState("")
    
    //Kjører funksjonen som henter alle Bond filmene én gang når siden åpnes
    useEffect(()=>{fetchBondMovies()}, [])

    async function fetchBondMovies() {
        //sender forespørsel til API
        const response = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=james bond&type=movie`)
        
        //konverterer svaret fra API til javascript
        const data = await response.json()

        //henter ut de 10 første fra listen
        setMovies(data.Search.slice(0,10))
    }

    //sjekker om bruker input er mindre enn 3 og kjører Bond film funksjonen dersom det er sant
    async function handleSearch(e) {
        const value = e.target.value
        setSearch(value)
        if(value.length < 3){
            fetchBondMovies()
            return
        }

        const response = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${value}&type=movie`)
        const data = await response.json()
        if(data.Search){
            setMovies(data.Search)
        }
    }

    return (<section>
        <header>
            <h1>Movie Search</h1>
            <input type="text" placeholder="Search movie..." value={search} onChange={handleSearch}/>
        </header>

        <ul> 
            {movies.map(movie => 
                (<li key={movie.imdbID}>
                    <MovieCard movie={movie}/>
                </li>
            ))}
        </ul>
    </section>)
}

export default Home