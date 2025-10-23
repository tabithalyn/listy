import Link from "next/link";
import { UserButton } from "@stackframe/stack";
import { stackServerApp } from "@/stack/server";
import ModeToggle from "./ModeToggle";
import { Button } from "@/components/ui/button";
import {
    HomeIcon,
    LogIn,
    LogOut,
    ListIcon
} from "lucide-react";

const Navbar = async () => {
  const user = await stackServerApp.getUser();
  const app = stackServerApp.urls;

  return (
    <nav className="sticky top-0 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center h-16 justify-between">
            <div className="flex items-center">
              <Link
                href="/"
                className="text-xl font-bold font-mono tracking-wider"
              >
                List
              </Link>
            </div>
            <div className="hidden md:flex items-center space-x-4">
                <Button variant="ghost" className="flex items-center gap-2" asChild>
                    <Link href="/lists">
                        <ListIcon className="w-4 h-4" />
                        <span className="hidden lg:inline">Lists</span>
                    </Link>
                </Button>
                <Button variant="ghost" className="flex items-center gap-2" asChild>
                    <Link href="/">
                        <HomeIcon className="w-4 h-4" />
                        <span className="hidden lg:inline">Home</span>
                    </Link>
                </Button>
                <ModeToggle />
                {user ? (
                    <>
                        <Button
                            variant="outline"
                            className="flex items-center gap-2"
                            asChild
                        >
                            <Link href={app.signOut}>
                                <LogOut className="w-4 h-4" />
                                <span className="hidden lg:inline">Sign Out</span>
                            </Link>
                        </Button>
                        <UserButton />
                    </>
                ) : (
                  <>
                    <Button
                      variant="ghost"
                      className="flex items-center gap-2"
                      asChild
                    >
                      <Link href={app.signIn}>
                        <LogIn className="w-4 h-4" />
                        <span className="hidden lg:inline">Sign In</span>
                      </Link>
                    </Button>
                  </>
                )}
            </div>
          </div>
        </div>
      </nav>
    );
}
 
export default Navbar;