// 2 way 
// Card for show movies data in This file 

import React from 'react';

const MoviesCard = ({ movies }) => {
  console.log("Movies received in card:", movies); 

  if (!movies || movies.length === 0) {
    return <p>No movies to show</p>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {movies.map((movie) => (
        <div key={movie.imdbID} className="p-4 border rounded shadow">
          <h3 className="text-lg font-semibold">{movie.Title}</h3>
          <img src={movie.Poster} alt={movie.Title} className="w-full h-auto mt-2" />
        </div>
      ))}
    </div>
  );
};

export default MoviesCard;






















// 1 way
// Card for show movies data in Api file

// import React from 'react';

// const MovieCard = ({ movie }) => {
//   return (
//     <div className="border p-4 shadow-lg rounded-md">
//       <img src={movie.Poster} alt={movie.Title} className="w-full h-60 object-cover" />
//       <h3 className="text-lg font-bold mt-2">{movie.Title}</h3>
//       <p className="text-gray-600">{movie.Year}</p>
//     </div>
//   );
// };

// export default MovieCard;
