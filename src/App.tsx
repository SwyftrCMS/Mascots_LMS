import { useState } from 'react';
import { AVATAR_MASCOTS } from './data/mascots';
import { AvatarCanvas, AvatarShape } from './components/AvatarCanvas';

export default function App() {
  const [shape, setShape] = useState<AvatarShape>('circle');

  return (
    <main className="min-h-screen bg-white px-6 py-10">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-end pb-8">
          <div
            role="group"
            aria-label="Avatar shape"
            className="flex items-center gap-1 p-1 bg-neutral-100 rounded-lg"
          >
            <button
              type="button"
              onClick={() => setShape('circle')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                shape === 'circle'
                  ? 'bg-white text-neutral-900 shadow-xs'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Circle
            </button>
            <button
              type="button"
              onClick={() => setShape('rounded')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                shape === 'rounded'
                  ? 'bg-white text-neutral-900 shadow-xs'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Square
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-6 gap-y-10 bg-white">
          {AVATAR_MASCOTS.map((mascot) => (
            <figure
              key={mascot.id}
              className="flex flex-col items-center bg-white"
            >
              <AvatarCanvas mascot={mascot} shape={shape} />
              <figcaption className="mt-3 text-xs text-neutral-500 text-center">
                {mascot.industry} · {mascot.gender}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </main>
  );
}
