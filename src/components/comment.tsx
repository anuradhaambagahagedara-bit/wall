
"use client";

import { useEffect, useState } from 'react';
import type { Comment as CommentType } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { formatDistanceToNow } from 'date-fns';
import { Button } from './ui/button';
import { VoteButtons } from './vote-buttons';
import { MessageSquare, ShieldAlert } from 'lucide-react';
import { ModerationDialog } from './moderation-dialog';

export function Comment({ comment }: { comment: CommentType }) {
  const [showReply, setShowReply] = useState(false);
  const [timeAgo, setTimeAgo] = useState('');

  useEffect(() => {
    setTimeAgo(formatDistanceToNow(comment.createdAt, { addSuffix: true }));
  }, [comment.createdAt]);


  return (
    <div className="flex gap-3">
      <Avatar>
        <AvatarImage src={comment.author.avatarUrl} alt={comment.author.name} />
        <AvatarFallback>{comment.author.name.charAt(0)}</AvatarFallback>
      </Avatar>
      <div className="flex-grow">
        <div className="flex items-center gap-2 text-sm">
          <span className="font-semibold">{comment.author.name}</span>
          {timeAgo && <span className="text-muted-foreground">• {timeAgo}</span>}
        </div>
        <p className="text-sm text-foreground/90 mt-1">{comment.content}</p>
        <div className="flex items-center gap-1 mt-2">
          <VoteButtons initialUpvotes={comment.upvotes} initialDownvotes={comment.downvotes} />
          <Button variant="ghost" size="sm" onClick={() => setShowReply(!showReply)}>
            <MessageSquare className="h-4 w-4 mr-2" />
            Reply
          </Button>
           <ModerationDialog comment={comment.content}>
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-destructive">
                <ShieldAlert className="h-4 w-4 mr-2" />
                Moderate
              </Button>
           </ModerationDialog>
        </div>
        
        {comment.replies && comment.replies.length > 0 && (
          <div className="mt-4 pl-4 border-l-2 border-border/50 space-y-4">
            {comment.replies.map(reply => (
              <Comment key={reply.id} comment={reply} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
