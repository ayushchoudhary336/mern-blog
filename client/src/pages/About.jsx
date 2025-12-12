export default function About() {
  return (
    <div className="min-h-screen relative flex items-center justify-center bg-gradient-to-b from-gray-950 via-gray-900 to-gray-800 text-white px-4 overflow-hidden">
      {/* Decorative floating accents (bhangra vibes) */}
      <div className="absolute -left-10 -top-10 opacity-20">
        <div
          className="h-36 w-36 rounded-full bg-gradient-to-tr from-indigo-500 to-pink-500 animate-bounce"
          style={{ animationDelay: "0s" }}
        />
      </div>
      <div className="absolute right-6 top-24 opacity-18">
        <div
          className="h-24 w-24 rounded-full bg-gradient-to-tr from-emerald-400 to-teal-500 animate-[bounce_3s_infinite]"
          style={{ animationDelay: "200ms" }}
        />
      </div>
      <div className="absolute left-1/2 bottom-6 -translate-x-1/2 opacity-12">
        <div
          className="h-56 w-56 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 animate-[bounce_5s_infinite]"
          style={{ animationDelay: "400ms" }}
        />
      </div>

      <main className="relative z-10 max-w-3xl w-full mx-auto p-6 md:p-10 rounded-3xl bg-gradient-to-br from-white/3 to-white/6 backdrop-blur-sm ring-1 ring-white/6 shadow-2xl border border-white/6">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl flex items-center justify-center bg-gradient-to-tr from-indigo-500 to-pink-500 text-white font-bold text-lg">
            BL
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">
              ByteLines
            </h1>
            <p className="text-sm text-gray-300 mt-1">
              Crisp tutorials • Practical code • Real-world tips
            </p>
          </div>
        </div>

        <section className="mt-6 text-gray-200 space-y-4">
          <p className="text-base leading-relaxed">
            Welcome to <span className="font-medium">ByteLines</span> — a
            focused, dark-themed blog by{" "}
            <span className="font-medium">Ayush Choudhary</span>. Bite-sized
            tutorials, project walkthroughs, and honest lessons from real
            development.
          </p>

          <p className="text-sm leading-relaxed text-gray-300">
            We keep posts short, practical, and example-first. Expect code
            snippets, performance tips, debugging stories, and mini-project
            guides you can apply today.
          </p>
        </section>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-white/3 ring-1 ring-white/6">
            <h3 className="text-sm font-medium">What you'll find</h3>
            <ul className="mt-2 text-xs text-gray-300 space-y-1">
              <li>Hands-on tutorials (React, Node, Android)</li>
              <li>Code snippets with explanations</li>
              <li>Performance & debugging tips</li>
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-white/3 ring-1 ring-white/6">
            <h3 className="text-sm font-medium">Community</h3>
            <p className="mt-2 text-xs text-gray-300">
              Comment, suggest topics, and share improvements. Learning happens
              faster when we build together.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-white/3 ring-1 ring-white/6">
            <h3 className="text-sm font-medium">Style</h3>
            <p className="mt-2 text-xs text-gray-300">
              Short, readable posts designed for dark-mode readers and focused
              coding sessions.
            </p>
          </div>
        </div>

        <section className="mt-6">
          <h2 className="text-sm font-semibold">Latest posts</h2>
          <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3">
            <article className="p-3 rounded-lg bg-white/4 ring-1 ring-white/6 text-sm">
              <h3 className="font-medium">Building a Fast Dev Workflow</h3>
              <p className="text-xs text-gray-300 mt-1">
                Tips and tools to speed up everyday coding.
              </p>
            </article>
            <article className="p-3 rounded-lg bg-white/4 ring-1 ring-white/6 text-sm">
              <h3 className="font-medium">Debugging Race Conditions</h3>
              <p className="text-xs text-gray-300 mt-1">
                Real examples and fixes from production bugs.
              </p>
            </article>
            <article className="p-3 rounded-lg bg-white/4 ring-1 ring-white/6 text-sm">
              <h3 className="font-medium">Small Optimizations, Big Wins</h3>
              <p className="text-xs text-gray-300 mt-1">
                Micro-optimizations that meaningfully improve UX.
              </p>
            </article>
          </div>
        </section>

        <div className="mt-6 flex items-center justify-between">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} ByteLines — created by Ayush Choudhary
          </p>
          <div className="text-xs text-gray-300">
            Theme: Dark • Read time: Short
          </div>
        </div>
      </main>
    </div>
  );
}
