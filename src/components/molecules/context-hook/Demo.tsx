import { Link, Outlet, Route, Routes } from "react-router-dom"
import Calculator from "../calculator/Calculator"
import ChatBot from "../chat bot/ChatBot"
import Form from "../demo-codes/Form"

export default function Demo() {
    const pages =  [
        {
            name: "ChatBot",
            href: "/",
            component:<ChatBot />
        },
        {
            name: "Calculator",
            href: "/demo-two",
            component:<Calculator />
        }
    ]
  return (
    <div className="w-full  mx-auto">
        <header>
            <nav className="flex gap-4">
                {pages.map((page) => (
                    <Link to={page.href} key={page.href}>{page.name}</Link>
                ))}
            </nav>
        </header>

        <main className="flex flex-1/4 min-h-screen items-center justify-center p-5">
           <Form />
        </main>
      
    </div>
  )
}
