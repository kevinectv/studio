import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full text-center text-sm text-muted-foreground py-6 px-6">
      <div className="w-full max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
        <p>
          &copy; {currentYear} Neon Stream™. All Rights Reserved.
        </p>
        <div className="flex items-center gap-6">
          <Link href="/privacy" className="hover:text-primary transition-colors">
            Privacidad
          </Link>
          <Link href="/terms" className="hover:text-primary transition-colors">
            Términos
          </Link>
        </div>
      </div>
    </footer>
  );
}
