import Navbar from "./components/Navbar";
import Mainroutes from "./routes/Mainroutes";

const App = () => {
  return (
    <div className="min-h-screen bg-[#faf8f3] px-4 py-5 text-[#292820] sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <Navbar />
        <Mainroutes />
      </div>
    </div>
  );
};

export default App;
