"use client";

import { useState } from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type VoteButtonsProps = {
  initialUpvotes: number;
  initialDownvotes: number;
  layout?: 'horizontal' | 'vertical';
};

export function VoteButtons({ initialUpvotes, initialDownvotes, layout = 'horizontal' }: VoteButtonsProps) {
  const [upvotes, setUpvotes] = useState(initialUpvotes);
  const [downvotes, setDownvotes] = useState(initialDownvotes);
  const [voteStatus, setVoteStatus] = useState<'up' | 'down' | null>(null);

  const handleUpvote = () => {
    if (voteStatus === 'up') {
      setVoteStatus(null);
      setUpvotes(upvotes - 1);
    } else {
      if(voteStatus === 'down') setDownvotes(downvotes - 1);
      setVoteStatus('up');
      setUpvotes(upvotes + 1);
    }
  };

  const handleDownvote = () => {
    if (voteStatus === 'down') {
      setVoteStatus(null);
      setDownvotes(downvotes - 1);
    } else {
      if(voteStatus === 'up') setUpvotes(upvotes - 1);
      setVoteStatus('down');
      setDownvotes(downvotes + 1);
    }
  };

  const score = upvotes - downvotes;

  return (
    <div className={cn("flex items-center gap-1", layout === 'vertical' && "flex-col")}>
      <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" onClick={handleUpvote}>
        <ArrowUp className={cn("h-5 w-5", voteStatus === 'up' ? 'text-primary fill-primary' : 'text-muted-foreground')} />
      </Button>
      <span className={cn(
        "font-bold text-sm min-w-[2rem] text-center",
        voteStatus === 'up' && 'text-primary',
        voteStatus === 'down' && 'text-blue-500'
      )}>
        {score}
      </span>
      <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" onClick={handleDownvote}>
        <ArrowDown className={cn("h-5 w-5", voteStatus === 'down' ? 'text-blue-500 fill-blue-500' : 'text-muted-foreground')} />
      </Button>
    </div>
  );
}
