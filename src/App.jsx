import React, { useEffect, useState } from 'react'
import heroImg from './assets/hero.png'
import Search from './components/Search'
import Spinner from './components/Spinner';
import MovieCard from './components/MovieCard';
import { useDebounce } from 'react-use';
import { getTrendingMovies, updateSearchcount } from './appwrite';

const API_BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OPTIONS ={
    method: 'GET',
    headers : {
        accept : 'application/json',
        Authorization: `Bearer ${API_KEY}`
    }
}

 const App = () => {

    const [searchTerm, setsearchTerm] = useState('');

    const [errormessage, seterrormessage] = useState('');

    const [movieList, setmovieList] = useState([]);
    const [isloading, setisloading] = useState(false);
    const [trendingMovies, settrendingMovies] = useState([]);

    // debounce the request term to prevent making too many api requests

    //by waiting for the user to stop typing 500ms
    const [debounceserachTerm, setdebounceserachTerm] = useState('');

    useDebounce(() => setdebounceserachTerm(searchTerm),500,[searchTerm]);

    const fetchMovies = async (query ='') => {

        setisloading(true);
        seterrormessage('');
        try{
             const endpoint = query 
             ? `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
             : `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`;

             const response = await fetch(endpoint,API_OPTIONS);
             
             if(! response.ok){
                throw new Error('failed')
             }

             const data= await response.json();
             console.log(data);

             if(data.Response == 'False') {
                seterrormessage(data.error || 'failed to fetch movies');
                setmovieList([]);
             }

             setmovieList(data.results || []);
             if(query && data.results.length > 0){
                await updateSearchcount(query,data.results[0]);
             }
            
        }catch(e){
            seterrormessage('error featching movie !');
            console.error(e);

        }finally {
            setisloading(false);
        }
    }

    const loadTrendingmovies = async () => {
        try{

            const movie = await getTrendingMovies();

            settrendingMovies(movie);

        }catch(e){
            console.log(e);
            
        }
    }

    useEffect( () => {
        fetchMovies(debounceserachTerm);
    },[debounceserachTerm])


    useEffect(() => {
        loadTrendingmovies();
    },[]);

    return (
        <main>
            <div className='pattern'/>

            <div className='wrapper'>
                <header>
                    <img src={heroImg} alt="Hero Banner" />
                    <h1> find  <span className='text-gradient'> movies</span>  that you enjoy</h1>
                    <Search searchTerm={searchTerm} setsearchTerm={setsearchTerm} />
                </header>

                {trendingMovies.length > 0 && (
                    <section className='trending'>
                        <h2>Treding Movies</h2>

                        <ul>
                            {trendingMovies.map((movie,index) => (
                                <li key={movie.$id}>
                                    <p>{index + 1}</p>
                                    <img src={movie.poster_url} alt={movie.title} />
                                </li>
                            ))}
                        </ul>
                    </section>
                ) }

                <section className='all-movies'>
                    <h2 className='mt-6'> All Movies </h2>
                    {isloading ? (
                        <Spinner></Spinner>
                    ): errormessage ? (
                        <p className='text-red-500'>{errormessage}</p>
                    ) : (
                        <ul>
                            {movieList.map( (movie) => (
                                <MovieCard key={movie.id} movie={movie} />
                            )
                            )}
                        </ul>
                    )}
                </section>

                
            </div>

        </main>
    )
}

export default App