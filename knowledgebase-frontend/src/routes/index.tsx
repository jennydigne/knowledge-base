import { createFileRoute, Link } from '@tanstack/react-router';

export const Route = createFileRoute('/')({
  component: App,
})

function App() {

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 flex flex-col items-center pt-40 gap-10">
      <h1 className="text-white text-4xl text-center font-medium">Welcome to the Knowledge Base</h1>
      <Link to="/articles"><button className="bg-gray-200 text-lg font-medium rounded px-4 py-2 hover:bg-gray-300 transition transform active:scale-95">Start exploring</button></Link>
    </div>
  )
}
