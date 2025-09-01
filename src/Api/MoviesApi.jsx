  // 2 way
 // IN this we fetch API data and send send it in another file then import this file in this file 

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import MoviesCard from '../pages/MovieCard';


const MoviesApi = () => {
  const [movies, setMovies] = useState([]);

  const API = "https://www.omdbapi.com/?i=tt3896198&apikey=1c12799f&s=titanic&page=1";

  const getApiData = async () => {
    try {
      const res = await axios.get(API);
      if (res.data && res.data.Search) {
        setMovies(res.data.Search); 
      } else {
        console.log("No results found");
      }
    } catch (error) {
      console.error("API fetch error:", error);
    }
  };

  useEffect(() => {
    getApiData();
  }, []);

  return (
    <div className='p-6'>
      <h1 className='text-2xl font-bold mb-4'>Fetched Movies</h1>
      <MoviesCard movies={movies} /> 
    </div>
  );
};

export default MoviesApi;


























                                                          // 1 way

                    // IN this we fetch API data and send send it in another file then import this file in this file 

// import axios from 'axios';
// import React, { useEffect, useState } from 'react';
// import MoviesCard from '../pages/MovieCard';

// const MoviesApi = () => {

//   const [movies, setMovies] = useState([]);

//   const API = "https://www.omdbapi.com/?i=tt3896198&apikey=1c12799f&s=titanic&page=1";

//   const getApiData = async () => {

//     try {
//       const res = await axios.get(API);

//       if (res.data && res.data.Search) {
//         setMovies(res.data.Search);
//         console.log(res.data.Search);

//       } else {
        
//         console.log("No results found");
//       }
//     }
//     catch (error) {
//       console.error("API fetch error:", error);
//     }
//   };

//   useEffect(() => {
//     getApiData();
//   }, []);

//   return (
//     <div>
//       <h2 className='text-3xl font-bold text-cyan-500 bg-red-700 p-4 mb-3'>Fetched Movies</h2>
//       <div className='p-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
//         {movies.map((movie) => (
//           <div className=' gap-4'>

        
//            <MoviesCard key={movie.ImdbID} movie={movie} />


//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default MoviesApi;









