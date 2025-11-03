import { Radio } from 'lucide-react';

export default function Loader() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background">
      <div className="flex items-center gap-4 text-3xl font-bold font-headline">
        <Radio className="w-10 h-10 text-primary animate-spin" />
        <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Cargando...
        </span>
      </div>
    </div>
  );
}
