import {useParams} from "react-router-dom";
import {useEffect, useState} from "react";

const API_KEY = "a1136a18"

function MoviePage(){
    const {movie} = useParams()
    const title = movie.replaceAll("-"," ")
    const [film, setFilm] = useState(null)

    useEffect(() => {fetchMovie()}, [])

    async function fetchMovie() {
        const response = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&t=${title}`)
        const data = await response.json()
        setFilm(data)
    }

    if(!film){
        return <p>Loading...</p>
    }
    /*har problemer med å vise enkelte plakater/poster. får en feilmelding fra API som kan skyldes server problemer eller nettleserens sikkerhets protokoll */
    return(
        <section>
            <article>
                <header>
                    <h1>{film.Title}</h1>
                    <p>{film.Year}</p>
                </header>

                <figure>
                    {film.Poster && film.Poster !== "N/A" ?(<img src={film.Poster} alt={film.Title}/>):(<p>No image</p>)}
                </figure>
                <p>{film.Plot}</p>
            </article>
        </section>
    )
}

export default MoviePage