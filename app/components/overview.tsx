import { Mail, User } from "lucide-react";

export default function Overview() {
  return (
    <div className="flex items-center w-full justify-between px-6">
        <div className="flex flex-col items-start text-xl w-full">
            <h1 className="font-semibold">Felipe De Paula: Full Stack Developer</h1>
            <p className="text-gray-200 font-extralight">Crio projetos e soluções eficientes.</p>
            <div className="flex justify-between w-full">
            <button className="rounded-xl bg-blue-500 px-2 font-semibold">Ver Meus Projetos</button>
            </div>
        </div>
    </div>
  );
}
