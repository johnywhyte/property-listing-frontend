import { Button } from "@/components/ui/button";
import Separator from "@/components/ui/separator";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import Image from "next/image";
import useNavBg from "@/hooks/useNavBg";
import { cn } from "@/lib/utils";
import { Menu } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import Navmenu from "./NavMenu";

const Navbar = () => {
  const background = useNavBg();
  const [open, setOpen] = useState(false);
  const openDrawer = () => setOpen(true);
  const closeDrawer = () => setOpen(false);

  return (
    <nav
      className={cn(
        "fixed left-0 top-0 z-10 m-auto flex w-dvw items-center justify-between bg-white px-6 py-[1.3125rem] transition-all ease-out md:px-20 lg:px-6 xl:px-20",
        background > 0 && "shadow-xl"
      )}
    >
      <Link href="/" className="hidden shrink-0 min-[375px]:block">
        <Image
          src="/nosbaan_logo.jpg"
          alt="Nosbaan logo"
          width={140}
          height={100}
        />
      </Link>
      {/* <Link href="/" className="block shrink-0 min-[375px]:hidden">
      <Image
        src={"/public/nosbaan_logo.jpg"}
        alt="Nosbaan logo"
        width={55}
        className="h-[55px] w-[55px]"
        height={55}
      />
      </Link> */}
      <Navmenu dir="row" />
      <div className="relative block lg:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Menu onClick={openDrawer} />
          </SheetTrigger>
          {open && (
            <SheetContent>
              <div className="w-full">
                <Navmenu dir="col" onClick={closeDrawer} />
                <Separator bg="border-slate-950 opacity-50" />

                <div className="flex flex-col items-start justify-start gap-3 lg:hidden">
                  <Link href="/login">
                    <Button
                      variant="ghost"
                      className="text-primary hover:text-primary"
                    >
                      Login
                    </Button>
                  </Link>
                  <Link href="/signup">
                    <Button>Open an account</Button>
                  </Link>
                </div>
              </div>
            </SheetContent>
          )}
        </Sheet>
      </div>

      <div className="hidden items-center justify-center gap-8 lg:flex">
        <Link href="/login">
          <Button variant="outline" className="text-primary hover:text-primary">
            Login
          </Button>
        </Link>
        <Link href="/signup">
          <Button>Get Started</Button>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
