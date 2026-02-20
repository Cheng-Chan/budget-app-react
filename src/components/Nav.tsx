import { HomeModernIcon } from "@heroicons/react/24/solid";

const Nav = () => {
    return (
        <nav className="max-w-6xl mx-auto py-6 px-4 flex justify-between items-center">
            <div className="flex items-center gap-2 text-teal-600 font-bold text-xl">
                <HomeModernIcon className="h-8 w-8" />
                <span>Budget</span>
            </div>
        </nav>
    );
}

export default Nav;