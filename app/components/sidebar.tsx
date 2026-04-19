

export default function Sidebar() {
  return (
    <aside className="w-64 h-screen bg-black text-white p-6 fixed">
      <h1 className="text-2xl font-bold mb-10">Rampriya</h1>

      <nav className="flex flex-col gap-4">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#experience">Experience</a>
        <a href="#education">Education</a>
        <a href="#thirukkural">Favourite Quotes</a>
        <a href="#blog">Blog</a>
        <a href="#contact">Contact</a>
      </nav>
    </aside>
  );
}