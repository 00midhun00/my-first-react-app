import React from 'react'
import searchIcon from '../assets/search.png'

 const Search = ({searchTerm,setsearchTerm}) => {
    return (
        <div className='search'>
            <div>
                <img src={searchIcon} alt="search" />

                <input type="text"
                placeholder="search through movies"
                value={searchTerm}
                onChange={(event) => setsearchTerm(event.target.value) }
                />
            </div>
        </div>
    )
}

export default Search