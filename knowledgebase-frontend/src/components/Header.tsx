import { Link } from "@tanstack/react-router";

export default function Header() {

  return (
    <>
      <header className="px-2 py-4 flex items-center bg-gray-800 shadow-lg">
        <h1 className="ml-4 text-xl font-semibold text-white hover:text-gray-200"><Link to="/">Knowledge Base</Link></h1>
      </header>
    </>
  )
}
