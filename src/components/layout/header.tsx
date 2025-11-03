import Logo from '@/components/logo';
import UserMenu from '@/components/user-menu';
import type { Track } from '@/lib/types';

interface HeaderProps {
  currentTrack: Track | null;
}

export default function Header({ currentTrack }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 flex w-full justify-center border-b border-white/10 bg-background/50 px-6 backdrop-blur-xl py-4">
      <div className="flex w-full max-w-7xl items-center justify-between">
        <Logo />
        <UserMenu currentTrack={currentTrack} />
      </div>
    </header>
  );
}
