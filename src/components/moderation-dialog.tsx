"use client";

import { useState } from 'react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { moderateComment, type ModerateCommentOutput } from '@/ai/flows/moderate-comments-for-toxicity';
import { Loader2 } from 'lucide-react';
import { Progress } from './ui/progress';

type ModerationDialogProps = {
  children: React.ReactNode;
  comment: string;
};

export function ModerationDialog({ children, comment }: ModerationDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ModerateCommentOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleModerate = async () => {
    setIsLoading(true);
    setError(null);
    setResult(null);
    try {
      const moderationResult = await moderateComment({ comment });
      setResult(moderationResult);
    } catch (e) {
      console.error(e);
      setError("Failed to moderate comment. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const onOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (open) {
      handleModerate();
    } else {
      setResult(null);
      setError(null);
    }
  }

  return (
    <AlertDialog open={isOpen} onOpenChange={onOpenChange}>
      <AlertDialogTrigger asChild>
        {children}
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Comment Moderation Analysis</AlertDialogTitle>
          <AlertDialogDescription>
            AI-powered analysis of the selected comment.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="py-4">
          {isLoading && (
            <div className="flex flex-col items-center justify-center gap-4">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p>Analyzing comment...</p>
            </div>
          )}
          {error && <p className="text-destructive">{error}</p>}
          {result && (
            <div className="space-y-4">
                <div>
                    <div className="flex justify-between mb-1">
                        <label className="text-sm font-medium">Toxicity Score</label>
                        <span className="text-sm font-bold text-primary">{(result.toxicityScore * 100).toFixed(0)}%</span>
                    </div>
                    <Progress value={result.toxicityScore * 100} />
                     <p className="text-xs text-muted-foreground mt-1">A score of how likely the comment is to be toxic.</p>
                </div>

                <div>
                    <h4 className="font-semibold mb-2">Moderation Suggestion:</h4>
                    <p className="text-sm p-3 bg-muted rounded-md border">{result.moderationSuggestions}</p>
                </div>
            </div>
          )}
        </div>
        <AlertDialogFooter>
          <AlertDialogCancel>Close</AlertDialogCancel>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
