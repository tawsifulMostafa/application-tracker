import Link from "next/link";

const Navbar = () => {
    return (
        <div className="flex justify-around">
            <Link href={"/"}>
                <p className="text-3xl font-bold">Application Tracker</p>
            </Link>
            <div className="flex gap-4">
                <Link href={"/add-application"}>
                    Add Application
                </Link>
                <Link href={"/all-application"}>All Application</Link>
            </div>
        </div>
    );
};

export default Navbar;