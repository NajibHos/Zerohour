import ThemeToggle from "./theme/theme-toggle";
import Link from "next/link";
import { Button } from "./ui/button";
import { Github } from "lucide-react";

export default async function Header() {

  return (
    <div className="h-auto w-full py-5 flex justify-center items-center">
      <div className="container  flex justify-between items-center">
        <span>
          <Link href='/'>
          <h2 className="text-2xl md:text-3xl font-semibold text-black dark:text-white">
            ZeroHour
          </h2>
          </Link>
        </span>

        <span className="w-auto flex gap-4">
          <span>
            <a
              href="https://github.com/NajibHos/Zerohour"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                variant='secondary'
                size='icon'
              >
                <Github />
              </Button>
            </a>
          </span>
          
          <ThemeToggle />
        </span>
      </div>
    </div>
  )
}