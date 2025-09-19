"use client";

import { useState } from 'react';
import { WandSparkles, Loader2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { suggestCommunities } from '@/ai/flows/suggest-communities-based-on-user-activity';
import type { Community } from '@/lib/types';

type CommunitySuggestionsProps = {
  allCommunities: Community[];
};

export function CommunitySuggestions({ allCommunities }: CommunitySuggestionsProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleSuggest = async () => {
    setIsLoading(true);
    setError(null);
    setSuggestions([]);

    try {
      const userActivity = "User frequently views posts about Sri Lankan food, travel in the central highlands, and local cricket matches. They have commented on posts about kottu and train journeys to Ella.";
      const availableCommunities = allCommunities.map(c => c.name);
      
      const result = await suggestCommunities({ userActivity, availableCommunities });
      setSuggestions(result.suggestedCommunities);
    } catch (e) {
      console.error(e);
      setError('Failed to get suggestions. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="bg-gradient-to-br from-primary/5 to-accent/5">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline text-lg">
          <WandSparkles className="text-primary" />
          Discover Communities
        </CardTitle>
        <CardDescription>
          Get AI-powered suggestions based on your activity.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button onClick={handleSuggest} disabled={isLoading} className="w-full">
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            'Suggest for me'
          )}
        </Button>
        {error && (
          <Alert variant="destructive" className="mt-4">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        {suggestions.length > 0 && (
          <div className="mt-4 space-y-2">
            <h4 className="font-semibold">We think you'll like:</h4>
            <ul className="space-y-1 list-disc list-inside">
              {suggestions.map(name => (
                <li key={name}>
                  <a href={`/b/${name}`} className="text-primary hover:underline">b/{name}</a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
