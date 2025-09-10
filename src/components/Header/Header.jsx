import Link from "next/link";
import Image from "next/image";

const logo = '/G.png'
const carrito = '/carrito.png'
const User = '/User.png'

export default function Header() {
    return (
        <header className="flex justify-between w-full h-[80px]  bg-white">
            <Image src={logo} width={80} height={80} alt="logo"></Image>

            <div className="flex justify-between mr-190 items-center text-blue-950 font-bold">
                <Link className="mr-10" href='/' > Gario´s </Link>
                <Link className="mr-2 " href='/'>Inicio</Link>
                <Link className="mr-2" href='/products' >Hombres</Link>
                <Link className="mr-2" href='/contact' >Mujeres</Link>

                

            </div>

            <div className="flex items-center">
                    <Link className="mr-4" href={"/"}>
                        <Image src={User} width={40} height={40} alt="user"></Image>
                    </Link>
                    <Link className="mr-20" href={"/"}>
                        <Image src={carrito} width={40} height={40} alt="carrito"></Image>
                    </Link>
                </div>
        </header>
    )

}