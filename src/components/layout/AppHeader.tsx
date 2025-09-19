'use client';

import { Map, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { SosButton } from '../SosButton';
import { DynamicWorldMap } from '../DynamicWorldMap';

export function AppHeader() {
  return (
    <header className="flex h-14 items-center gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6">
      <SidebarTrigger className="md:hidden" />
      <div className="w-full flex-1">
        <form>
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search..."
              className="w-full appearance-none bg-background pl-8 shadow-none md:w-2/3 lg:w-1/3"
            />
          </div>
        </form>
      </div>
      <Dialog>
        <DialogTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className="h-9 w-9"
          >
            <Map className="h-4 w-4" />
            <span className="sr-only">Open Map</span>
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-3xl h-3/4 flex flex-col">
          <DialogHeader>
            <DialogTitle>World Map</DialogTitle>
          </DialogHeader>
          <div className="flex-1">
            <DynamicWorldMap />
          </div>
        </DialogContent>
      </Dialog>
      <SosButton />
    </header>
  );
}
