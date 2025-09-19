
"use client";

import Link from 'next/link';
import Image from 'next/image';
import { MessageSquare, Link as LinkIcon } from 'lucide-react';
import type { Post } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { VoteButtons } from './vote-buttons';
import { formatDistanceToNow } from 'date-fns';
import { useEffect, useState } from 'react';

type PostItemProps = {
  post: Post;
};

export function PostItem({ post }: PostItemProps) {
  const [timeAgo, setTimeAgo] = useState('');

  useEffect(() => {
    setTimeAgo(formatDistanceToNow(post.createdAt, { addSuffix: true }));
  }, [post.createdAt]);

  const renderContent = () => {
    switch (post.type) {
      case 'image':
        return (
          <div className="relative w-full h-96 mt-2 rounded-md overflow-hidden">
            <Image 
              src={post.content} 
              alt={post.title} 
              fill 
              className="object-cover"
              data-ai-hint="post image" 
            />
          </div>
        );
      case 'link':
        return (
          <a href={post.content} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 mt-2 text-sm text-primary hover:underline">
            <LinkIcon className="h-4 w-4" />
            {post.content}
          </a>
        );
      case 'text':
      default:
        return <p className="text-sm text-foreground/80 mt-2 line-clamp-4">{post.content}</p>;
    }
  };

  return (
    <Card className="hover:border-primary/50 transition-colors duration-200 overflow-hidden">
      <div className="flex">
        <div className="hidden sm:flex flex-col items-center p-2 bg-muted/50">
          <VoteButtons initialUpvotes={post.upvotes} initialDownvotes={post.downvotes} layout="vertical" />
        </div>
        <div className="flex-grow">
          <CardHeader className="p-4 pb-2">
            <div className="flex items-center text-xs text-muted-foreground gap-2">
              <Link href={`/b/${post.community.name}`} className="flex items-center gap-1 hover:underline">
                <Avatar className="h-5 w-5">
                  <AvatarImage src={post.community.iconUrl} alt={post.community.name} />
                  <AvatarFallback>{post.community.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <span className="font-bold text-foreground">b/{post.community.name}</span>
              </Link>
              <span>•</span>
              <span>Posted by <Link href={`/user/${post.author.name}`} className="hover:underline">u/{post.author.name}</Link></span>
              {timeAgo && <span>{timeAgo}</span>}
            </div>
            <h2 className="font-headline text-xl font-semibold leading-tight mt-1">
              <Link href={`/b/${post.community.name}/posts/${post.id}`} className="hover:underline">
                {post.title}
              </Link>
            </h2>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            {renderContent()}
          </CardContent>
          <CardFooter className="p-4 pt-0 flex justify-between">
            <Link href={`/b/${post.community.name}/posts/${post.id}`} className="flex items-center gap-2 text-sm text-muted-foreground hover:bg-accent p-2 rounded-md">
                <MessageSquare className="h-4 w-4" />
                <span>{post.commentCount} Comments</span>
            </Link>
            <div className="sm:hidden">
              <VoteButtons initialUpvotes={post.upvotes} initialDownvotes={post.downvotes} layout="horizontal" />
            </div>
          </CardFooter>
        </div>
      </div>
    </Card>
  );
}
