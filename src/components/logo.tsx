import { Radio } from 'lucide-react';

export default function Logo() {
  return (
    <div className="flex items-center gap-2 text-2xl font-bold font-headline">
      <Radio className="w-8 h-8 text-primary animate-pulse" />
      <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
        Neon Stream
      </span>
    </div>
  );
}
