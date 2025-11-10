import Image from "next/image"
import Link from "next/link"



function Navbar() {
    const Links = [
        {
            href:"guide",
            title : "Guide",

        },
        {
            href : "/pricing",
            title : "Pricing"
        },
        {
            href : "/login",
            title : "Login"
        }
    ]
  return (
    <div className="flex items-center justify-between py-4">
        <Link href="/">
        <Image draggable = {false}
        loading="lazy"
        src="/logo.svg"
        height={50}
        width={50}
        alt="logo"
        />
        </Link>
        <div className="flex items-center gap-8">
            {Links.map((link,index) =>(
                <Link href={link.href } key={index} className="text-neutral-800 font-medium hover:text-neutral-600 transition duration-200">
                    {link.title}
                </Link>
                ))}
                <button className="bg-[#2679f3] px-4 py-2 rounded-lg text-white shadow-lg text-shadow-md tracking-wide">Start free trail</button>

        </div>
    </div>
  )
}

export default Navbar