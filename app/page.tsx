import About from "./components/sections/about/About";
import Thirukkural from "./components/sections/Thirukkural/Thirukkural";

export default function Home() {
  return (
    <div>
      <h1 className="text-3xl font-bold">Welcome to My Portfolio 🚀</h1>
      <p className="mt-4">
        Explore my work, skills, and journey using the sidebar.
      </p>
      <About/>
      <Thirukkural/>
    </div>
  );
}