import { Link } from 'react-router-dom';

import type { ExceptionInterface } from '../interfaces/exception.interface';

export default function Exception({ message = 'Page Not Found', status = 404 }: ExceptionInterface ) {
  return (
    <div className="flex flex-col items-center justify-center h-[85vh] text-center">
      <h1 className="text-4xl font-bold mb-2 text-red-600">{status}</h1>
      <p className="text-2xl mb-4 text-gray-600">{message}</p>
      <Link
        to="/"
        className="text-blue-600 hover:underline"
      >
        Back to Home
      </Link>
    </div>
  );
}
