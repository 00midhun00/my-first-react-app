import React, { useEffect, useState } from 'react'
import heroImg from './assets/hero.png'
import Search from './components/Search'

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

    const fetchMovies = async () => {

        setisloading(true);
        seterrormessage('');
        try{
             const endpoint = `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`;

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
            
        }catch(e){
            seterrormessage('error featching movie !');
            console.error(e);

        }finally {
            setisloading(false);
        }
    }

    useEffect( () => {
        fetchMovies();
    },[])
    return (
        <main>
            <div className='pattern'/>

            <div className='wrapper'>
                <header>
                    <img src={heroImg} alt="Hero Banner" />
                    <h1> find  <span className='text-gradient'> movies</span>  that you enjoy</h1>
                    <Search searchTerm={searchTerm} setsearchTerm={setsearchTerm} />
                </header>

                <section className='all-movies'>
                    <h2> All Movies </h2>
                    {isloading ? (
                        <p className='text-white'> Loading....</p>
                    ): errormessage ? (
                        <p className='text-red-500'>{errormessage}</p>
                    ) : (
                        <ul>
                            {movieList.map( (movie) => (
                                <p key={movie.id} className='text-white'>{movie.title}</p>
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