'use client';

import { useRouter } from 'next/navigation';

const EventsBtn = () => {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.push('/')}
      className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
    >
      Back to Home
    </button>
  );
};

export default EventsBtn;
