import { Mail, User } from "lucide-react";

export default function Nav() {
  return (
    <div className="flex items-center w-full justify-between px-6 mt-4">
        <div className="flex items-center text-[16px]">
            <h1 className="font-semibold text-blue-400 text-[18px]">F</h1>
            <h2>elipe De Paula</h2>
        </div>
        <div className="flex gap-4">
        <div className="border-2 border-blue-400 rounded-full p-1">
            <User size={16} />
        </div>
        <div className="border-2 border-blue-400 rounded-full p-1">
            <Mail size={16} />
        </div>
        </div>
    </div>
  );
}
