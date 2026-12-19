import Link from "next/link";
import React from "react";
import { SignInButton, SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import NavItems from "./NavItems";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link href="/" aria-label="EduVoice home" className="shrink-0 transition-transform hover:scale-[1.02]">
        <Logo />
      </Link>
      <div className="flex items-center gap-3 max-[420px]:gap-2">
        <NavItems />
        <ThemeToggle />
        <SignedOut>
          <SignInButton>
            <button className="btn-signin">Sign In</button>
          </SignInButton>
        </SignedOut>
        <SignedIn>
          <UserButton />
        </SignedIn>
      </div>
    </nav>
  );
};

export default Navbar;
