// import React, { useState, useEffect } from "react";

// const PlayfulLoader = () => {
//     const [dots, setDots] = useState(0);

//     useEffect(() => {
//         const interval = setInterval(() => {
//             setDots((prev) => (prev < 3 ? prev + 1 : 0));
//         }, 500);
//         return () => clearInterval(interval);
//     }, []);

//     return (
//         <div>

//             <div className="flex items-center justify-center w-full h-screen">
//                 <div className="text-center">
//                     <h1 className="text-4xl md:text-6xl font-bold flex items-center justify-center gap-2">
//                         L
//                         <svg
//                             stroke="currentColor"
//                             fill="currentColor"
//                             strokeWidth="0"
//                             viewBox="0 0 24 24"
//                             className="animate-spin h-1em w-1em mx-1"
//                             height="1em"
//                             width="1em"
//                             xmlns="http://www.w3.org/2000/svg"
//                         >
//                             <path d="M12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2ZM13.6695 15.9999H10.3295L8.95053 17.8969L9.5044 19.6031C10.2897 19.8607 11.1286 20 12 20C12.8714 20 13.7103 19.8607 14.4956 19.6031L15.0485 17.8969L13.6695 15.9999ZM5.29354 10.8719L4.00222 11.8095L4 12C4 13.7297 4.54894 15.3312 5.4821 16.6397L7.39254 16.6399L8.71453 14.8199L7.68654 11.6499L5.29354 10.8719ZM18.7055 10.8719L16.3125 11.6499L15.2845 14.8199L16.6065 16.6399L18.5179 16.6397C19.4511 15.3312 20 13.7297 20 12L19.997 11.81L18.7055 10.8719ZM12 9.536L9.656 11.238L10.552 14H13.447L14.343 11.238L12 9.536ZM14.2914 4.33299L12.9995 5.27293V7.78993L15.6935 9.74693L17.9325 9.01993L18.4867 7.3168C17.467 5.90685 15.9988 4.84254 14.2914 4.33299ZM9.70757 4.33329C8.00021 4.84307 6.53216 5.90762 5.51261 7.31778L6.06653 9.01993L8.30554 9.74693L10.9995 7.78993V5.27293L9.70757 4.33329Z"></path>
//                         </svg>
//                         ading
//                         <div className="flex items-end gap-3 mt-10">
//                             {[...Array(3)].map((_, i) => (
//                                 <div
//                                     key={i}
//                                     className={`w-4 h-4 rounded-full bg-black transition-all duration-300 ${i < dots ? 'opacity-100' : 'opacity-20'
//                                         }`}
//                                 />
//                             ))}
//                         </div>
//                     </h1>
//                 </div>
//             </div>

//         </div>
//     );
// };

// export default PlayfulLoader;











// import React, { useState, useEffect } from "react";

// const PlayfulLoader = () => {
//     return (
//         <div className="flex items-center justify-center w-full h-screen bg-white">
//             <div className="text-center space-y-8">
//                 {/* Spinning "Loading" text */}
//                 <div className="text-4xl md:text-6xl font-bold flex items-end justify-center">
//                     L
//                     <svg
//                         stroke="currentColor"
//                         fill="currentColor"
//                         strokeWidth="0"
//                         viewBox="0 0 24 24"
//                         className="animate-spin h-1em w-1em mx-1"
//                         height="1em"
//                         width="1em"
//                         xmlns="http://www.w3.org/2000/svg"
//                     >
//                         <path d="M12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2ZM13.6695 15.9999H10.3295L8.95053 17.8969L9.5044 19.6031C10.2897 19.8607 11.1286 20 12 20C12.8714 20 13.7103 19.8607 14.4956 19.6031L15.0485 17.8969L13.6695 15.9999ZM5.29354 10.8719L4.00222 11.8095L4 12C4 13.7297 4.54894 15.3312 5.4821 16.6397L7.39254 16.6399L8.71453 14.8199L7.68654 11.6499L5.29354 10.8719ZM18.7055 10.8719L16.3125 11.6499L15.2845 14.8199L16.6065 16.6399L18.5179 16.6397C19.4511 15.3312 20 13.7297 20 12L19.997 11.81L18.7055 10.8719ZM12 9.536L9.656 11.238L10.552 14H13.447L14.343 11.238L12 9.536ZM14.2914 4.33299L12.9995 5.27293V7.78993L15.6935 9.74693L17.9325 9.01993L18.4867 7.3168C17.467 5.90685 15.9988 4.84254 14.2914 4.33299ZM9.70757 4.33329C8.00021 4.84307 6.53216 5.90762 5.51261 7.31778L6.06653 9.01993L8.30554 9.74693L10.9995 7.78993V5.27293L9.70757 4.33329Z"></path>
//                     </svg>
//                     ading
//                 <div className="flex space-x-2 justify-center items-center ms-1">
//                     <span className="sr-only">Loading...</span>
//                     <div className="md:h-3.5 md:w-3.5 h-3 w-3 bg-black rounded-full animate-bounce [animation-delay:-0.3s]"></div>
//                     <div className="md:h-3.5 md:w-3.5 h-3 w-3 bg-black rounded-full animate-bounce [animation-delay:-0.15s]"></div>
//                     <div className="md:h-3.5 md:w-3.5 h-3 w-3 bg-black rounded-full animate-bounce"></div>
//                 </div>
//                 </div>

//             </div>
//         </div>
//     );
// };

// export default PlayfulLoader;












const Loader = () => {
    return (
        <div className="flex items-center justify-center gap-2 md:gap-3 w-full h-screen bg-[#F1F1F1]">
            <div className="md:p-2.5 p-2 bg-[#C9AF2F] rounded-full animate-bounce [animation-delay:-0.3s]"></div>
            <div className="md:p-2.5 p-2 bg-[#C9AF2F] rounded-full animate-bounce [animation-delay:-0.15s]"></div>
            <div className="md:p-2.5 p-2 bg-[#C9AF2F] rounded-full animate-bounce"></div>
        </div>
    );
};

export default Loader;