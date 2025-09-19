"use client";

import { useState } from 'react';
import type { Comment as CommentType } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Textarea } from './ui/textarea';
import { Button } from './ui/button';
import { getCurrentUser } from '@/lib/data';
import { Comment } from './comment';

type CommentSectionProps = {
  postId: string;
  initialComments: CommentType[];
};

export function CommentSection({ postId, initialComments }: CommentSectionProps) {
  const [comments, setComments] = useState<CommentType[]>(initialComments);
  const [newComment, setNewComment] = useState('');
  const currentUser = getCurrentUser();

  const handleAddComment = () => {
    if (!newComment.trim()) return;

    const newCommentObject: CommentType = {
      id: `cm${Date.now()}`,
      postId,
      author: currentUser,
      content: newComment,
      createdAt: new Date(),
      upvotes: 1,
      downvotes: 0,
      replies: [],
    };

    setComments([newCommentObject, ...comments]);
    setNewComment('');
  };

  return (
    <Card className="mt-6">
      <CardHeader>
        <CardTitle className="font-headline text-lg">Comments ({comments.length})</CardTitle>
        <div className="pt-4 space-y-2">
            <p className="text-sm">Comment as <span className="text-primary">{currentUser.name}</span></p>
            <Textarea 
                placeholder="What are your thoughts?" 
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                />
            <div className="flex justify-end">
                <Button onClick={handleAddComment} disabled={!newComment.trim()}>Comment</Button>
            </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {comments.map(comment => (
            <Comment key={comment.id} comment={comment} />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
