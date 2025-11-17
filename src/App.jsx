import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
export default function App() {
  return (
    <main>
      {/*Gradient image*/}
      <img
        className="absolute top-0 right-0 opacity-60 -z-1"
        src="/gradient.png"
        alt="Gradient-img "
      />
      {/* Blur Effect*/}
      <div className="absolute top-[20%] right-[-5%] w-[40rem] h-[40rem] bg-[#e99b63] blur-3xl opacity-50 -rotate-[30deg] -z-10 rounded-full"></div>
      <Header />
      <Hero />
    </main>
  );
}
