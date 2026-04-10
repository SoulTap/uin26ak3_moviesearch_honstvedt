import {Link} from "react-router-dom"

function MovieCard({movie}){
    //lager en slug som bytter ut mellomrom med -
    const slug = movie.Title.replaceAll(" ","-")
    return (<article>
        {/*endrer linken til å bruke slug. bruker figure for bilder/poster, men dersom den ikke finnes bruker jeg No Image som en fallback.
        Blir møtt med en error fra API som kan skyldes server problemer eller nettleserens sikkerhets protokoll.*/}
        <Link to={`/${slug}`}>
            <figure>
                {movie.Poster !== "N/A" ? (<img src={movie.Poster} alt={movie.title}/>) : (<p>No Image</p>)}
            </figure>
            <header>
                <h2>{movie.Title}</h2>
                <p>{movie.Year}</p>
            </header>
        </Link>
    </article>)
}

export default MovieCard