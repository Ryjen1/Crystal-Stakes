// // src/app/not-found.tsx
// 'use client';

// import { useEffect } from 'react';
// import { useRouter } from 'next/navigation';

// export default function NotFound() {
//   const router = useRouter();

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       router.push('/');
//     }, 5000);
//     return () => clearTimeout(timer);
//   }, [router]);

//   return (
//     <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-rose-50 to-purple-50 p-6">
//       <div className="text-center">
//         <div className="w-24 h-24 bg-gradient-to-br from-rose-400 to-pink-500 rounded-full flex items-center justify-center mb-6 mx-auto">
//           <span className="text-4xl">💎</span>
//         </div>
//         <h1 className="text-6xl font-light text-gray-800 mb-4" style={{ fontFamily: 'serif' }}>
//           404
//         </h1>
//         <h2 className="text-2xl font-medium text-gray-600 mb-2" style={{ fontFamily: 'serif' }}>
//           Crystal Not Found
//         </h2>
//         <p className="text-gray-500 mb-8 max-w-md" style={{ fontFamily: 'serif' }}>
//           The page you're looking for doesn't exist. But don't worry — your staking journey is still sparkling!
//         </p>
//         <button
//           onClick={() => router.push('/')}
//           className="px-6 py-3 bg-gradient-to-r from-rose-400 to-pink-500 text-white rounded-xl font-medium hover:shadow-lg transition-all duration-300"
//           style={{ fontFamily: 'serif' }}
//         >
//           Return to Crystal Stakes
//         </button>
//       </div>
//     </div>
//   );
// }

'use client';


export const dynamic = 'force-dynamic';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function NotFound() {
  const router = useRouter();

  // Optional: Redirect to home after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      router.push('/');
    }, 5000);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-rose-50 to-purple-50 p-6">
      <div className="text-center">
        <div className="w-24 h-24 bg-gradient-to-br from-rose-400 to-pink-500 rounded-full flex items-center justify-center mb-6 mx-auto">
          <span className="text-4xl">💎</span>
        </div>
        <h1 className="text-6xl font-light text-gray-800 mb-4" style={{ fontFamily: 'serif' }}>
          404
        </h1>
        <h2 className="text-2xl font-medium text-gray-600 mb-2" style={{ fontFamily: 'serif' }}>
          Crystal Not Found
        </h2>
        <p className="text-gray-500 mb-8 max-w-md" style={{ fontFamily: 'serif' }}>
          The page you're looking for doesn't exist. But don't worry — your staking journey is still sparkling!
        </p>
        <button
          onClick={() => router.push('/')}
          className="px-6 py-3 bg-gradient-to-r from-rose-400 to-pink-500 text-white rounded-xl font-medium hover:shadow-lg transition-all duration-300"
          style={{ fontFamily: 'serif' }}
        >
          Return to Crystal Stakes
        </button>
      </div>
    </div>
  );
}