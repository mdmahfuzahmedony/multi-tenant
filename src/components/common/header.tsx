"use client";

import { Brain, Home, LogIn, UserPlus, Users } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "../ui/button";
import { 
  
  SignInButton, 
  SignUpButton, 
  UserButton 
} from "@clerk/nextjs";

export default function Header() {
  const pathname = usePathname();

  const navItems = [
    { href: "/", label: "Home", icon: <Home className="w-4 h-4" /> },
    {
      href: "/select-org",
      label: "Switch Organization",
      icon: <Users className="w-4 h-4" />,
    },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur">
      <div className="container mx-auto px-5 h-16 flex items-center justify-between">
        {/* LOGO SECTION */}
        <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight">
          <div className="bg-blue-600 p-1.5 rounded-lg">
            <Brain className="h-6 w-6 text-white" />
          </div>
          <span className="text-slate-900">DocuAI</span>
        </Link>

        {/* MIDDLE NAVIGATION */}
        <nav className="hidden md:flex items-center gap-4">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname?.startsWith(item.href));

            return (
              <Link key={item.href} href={item.href} className="no-underline">
                <Button
                  variant={isActive ? "secondary" : "ghost"}
                  size="sm"
                  className={`gap-2 font-medium ${isActive ? "text-blue-600 bg-blue-50" : "text-slate-600 hover:text-blue-600"}`}
                >
                  {item.icon}
                  {item.label}
                </Button>
              </Link>
            );
          })}
        </nav>

        {/* AUTH BUTTONS SECTION */}
        <div className="flex items-center gap-3">
         
            {/* Sign In Button */}
            <SignInButton mode="modal">
              <Button variant="ghost" size="sm" className="gap-2 text-slate-600">
                <LogIn className="h-4 w-4" />
                Sign In
              </Button>
            </SignInButton>

            {/* Sign Up Button (কালার ছবির মতো ডার্ক রাখা হয়েছে) */}
            <SignUpButton mode="modal">
              <Button size="sm" className="gap-2 bg-slate-900 text-white hover:bg-slate-800 transition-colors px-4">
                <UserPlus className="h-4 w-4" />
                Sign Up
              </Button>
            </SignUpButton>
         

      
            {/* ইউজার লগইন থাকলে শুধু প্রোফাইল আইকন */}
            <div className="border rounded-full p-0.5 border-slate-200">
              <UserButton 
                appearance={{
                  elements: {
                    userButtonAvatarBox: "h-8 w-8"
                  }
                }}
              />
            </div>
          
        </div>
      </div>
    </header>
  );
}