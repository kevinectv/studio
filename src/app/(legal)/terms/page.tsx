import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function TermsOfService() {
    return (
        <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
            <div className="max-w-2xl mx-auto p-8 text-center">
                <h1 className="text-4xl font-bold font-headline mb-4 text-primary">Terms of Service</h1>
                <p className="text-muted-foreground mb-8">
                    This is a placeholder page for the Terms of Service. In a real application, this page would outline the rules and regulations for the use of the Neon Stream application.
                </p>
                <div className="prose prose-invert mx-auto text-left">
                    <h2>1. Acceptance of Terms</h2>
                    <p>By accessing or using our service, you agree to be bound by these Terms. If you disagree with any part of the terms, then you may not access the service.</p>
                    <h2>2. Use of Service</h2>
                    <p>You agree to use the service only for lawful purposes and in a way that does not infringe the rights of, restrict or inhibit anyone else&apos;s use and enjoyment of the service.</p>
                    <h2>3. Intellectual Property</h2>
                    <p>The service and its original content, features, and functionality are and will remain the exclusive property of Neon Stream and its licensors.</p>
                </div>
                <Button asChild className="mt-8">
                    <Link href="/">Return to Home</Link>
                </Button>
            </div>
        </div>
    );
}
