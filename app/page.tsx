import Image from "next/image";
import Nav from "./components/nav";
import Overview from "./components/overview";
import Skills from "./components/skills";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen items-center bg-zinc-50 font-sans dark:bg-black">
     <Nav />
     <Overview />
     <Skills></Skills>
    </div>
  );
}
