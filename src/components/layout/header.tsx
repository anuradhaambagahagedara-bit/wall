"use client";

import Link from 'next/link';
import { Palmtree, Search, PenSquare, LogIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { getCurrentUser } from '@/lib/data';

export function Header() {
  const currentUser = getCurrentUser();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card shadow-sm">
      <div className="container mx-auto flex h-16 items-center px-4">
        <Link href="/" className="flex items-center gap-2 mr-6">
          <Palmtree className="h-8 w-8 text-primary" />
          <span className="font-headline text-2xl font-bold tracking-tight text-foreground">
            WalPal
          </span>
        </Link>

        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Search WalPal"
            className="w-full max-w-lg pl-10 bg-background"
          />
        </div>

        <div className="flex items-center gap-2 ml-4">
          <Link href="/submit" passHref>
            <Button variant="outline" className="hidden sm:inline-flex">
              <PenSquare className="mr-2 h-4 w-4" />
              Submit
            </Button>
          </Link>
          <Link href="/submit" passHref>
            <Button variant="ghost" size="icon" className="sm:hidden">
              <PenSquare className="h-5 w-5" />
            </Button>
          </Link>

          {currentUser ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                  <Avatar>
                    <AvatarImage src={currentUser.avatarUrl} alt={currentUser.name} />
                    <AvatarFallback>{currentUser.name.charAt(0).toUpperCase()}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end">
                <DropdownMenuLabel>
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{currentUser.name}</p>
                    <p className="text-xs leading-none text-muted-foreground">u/{currentUser.name}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href={`/user/${currentUser.name}`}>My Profile</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>Settings</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Log out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
             <Button>
                <LogIn className="mr-2 h-4 w-4" />
                Login
             </Button>
          )}
        </div>
      </div>
    </header>
  );
}
