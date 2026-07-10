import React from 'react';

function App() {
  return (
    <div className="relative min-h-screen w-full bg-background overflow-hidden selection:bg-primary/30 selection:text-accent">
      {/* Premium Background Mesh Glows */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute bottom-[20%] right-[-10%] w-[45vw] h-[45vw] rounded-full bg-accent/5 blur-[100px]" />
      </div>

      <main className="relative z-10 w-full flex flex-col items-center justify-center min-h-screen">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-center bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400">
          The Future of Education
        </h1>
        <p className="mt-4 text-gray-400 text-center max-w-md font-sans">
          Building an ultra-premium digital experience for India's elite institute.
        </p>
      </main>
    </div>
  );
}

export default App;