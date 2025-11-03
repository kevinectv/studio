'use client';
import { useState } from 'react';
import { getFilteredStations } from '@/ai/flows/dynamic-station-filtering';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Sparkles, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent } from '@/components/ui/card';

export function StationFilter() {
  const [preferences, setPreferences] = useState('');
  const [suggestions, setSuggestions] = useState('');
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!preferences.trim()) {
        toast({
            title: "Error",
            description: "Please enter your preferences.",
            variant: "destructive"
        })
        return;
    }
    setLoading(true);
    setSuggestions('');
    try {
      const result = await getFilteredStations({ userPreferences: preferences });
      setSuggestions(result.suggestedFilters);
    } catch (error) {
      console.error(error);
      toast({
          title: "AI Error",
          description: "Could not get suggestions at this time. Please try again later.",
          variant: "destructive"
      })
    }
    setLoading(false);
  };

  return (
    <section className="w-full max-w-3xl mx-auto">
        <Card className="bg-card/50 border-border/20 backdrop-blur-lg">
            <CardContent className="p-6">
                <h2 className="text-2xl font-bold font-headline mb-4 flex items-center gap-2">
                    <Wand2 className="w-6 h-6 text-primary" />
                    AI Station Discovery
                </h2>
                <p className="text-muted-foreground mb-4">
                    Tell us what you&apos;re in the mood for, and our AI will suggest the perfect station filters for you.
                </p>
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
                    <Input 
                    value={preferences}
                    onChange={(e) => setPreferences(e.target.value)}
                    placeholder="e.g. '80s synthwave for late night drives'"
                    className="flex-grow bg-input/50 h-12 text-base"
                    />
                    <Button 
                        type="submit" 
                        disabled={loading} 
                        className="h-12 text-base px-6 bg-primary hover:bg-primary/90 text-primary-foreground transition-all hover:shadow-[0_0_15px_hsl(var(--primary)/0.5)]"
                    >
                    <Sparkles className="mr-2 h-5 w-5" />
                    {loading ? 'Thinking...' : 'Suggest'}
                    </Button>
                </form>

                {suggestions && (
                    <div className="mt-6 p-4 bg-muted/50 rounded-lg border border-border/20">
                        <h3 className="font-semibold text-lg mb-2">Suggested Filters:</h3>
                        <p className="text-accent-foreground bg-accent/20 p-3 rounded-md">{suggestions}</p>
                    </div>
                )}
            </CardContent>
        </Card>
    </section>
  );
}
