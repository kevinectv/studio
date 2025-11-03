import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function PrivacyPolicy() {
    return (
        <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
            <div className="max-w-2xl mx-auto p-8 text-center">
                <h1 className="text-4xl font-bold font-headline mb-4 text-primary">Privacy Policy</h1>
                <p className="text-muted-foreground mb-8">
                    This is a placeholder page for the Privacy Policy. In a real application, this page would contain detailed information about how user data is collected, used, and protected.
                </p>
                <div className="prose prose-invert mx-auto text-left">
                    <h2>1. Information We Collect</h2>
                    <p>We collect information you provide directly to us, such as when you create an account, as well as information that is automatically collected when you use our service, like your listening history and device information.</p>
                    <h2>2. How We Use Information</h2>
                    <p>We use the information we collect to provide, maintain, and improve our services, including to personalize your listening experience and to communicate with you.</p>
                    <h2>3. Sharing of Information</h2>
                    <p>We do not share your personal information with third parties except as described in this Privacy Policy, such as with your consent or for legal reasons.</p>
                </div>
                <Button asChild className="mt-8">
                    <Link href="/">Return to Home</Link>
                </Button>
            </div>
        </div>
    );
}
