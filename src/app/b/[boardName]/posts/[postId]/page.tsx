
"use client";

import { notFound } from 'next/navigation';
import { Header } from '@/components/layout/header';
import { getPostById, getCommentsByPostId, getCommunityByName } from '@/lib/data';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { formatDistanceToNow } from 'date-fns';
import { VoteButtons } from '@/components/vote-buttons';
import { MessageSquare, Link as LinkIcon } from 'lucide-react';
import Image from 'next/image';
import { CommentSection } from '@/components/comment-section';
import { CommunitySidebar } from '@/components/community-sidebar';
import { useEffect, useState } from 'react';

type PostPageProps = {
  params: {
    postId: string;
    boardName: string;
  };
};

export default function PostPage({ params }: PostPageProps) {
  const [timeAgo, setTimeAgo] = useState('');
  const post = getPostById(params.postId);

  useEffect(() => {
    if (post) {
      setTimeAgo(formatDistanceToNow(post.createdAt, { addSuffix: true }));
    }
  }, [post]);

  if (!post || post.community.name !== params.boardName) {
    notFound();
  }
  
  const community = getCommunityByName(params.boardName);
  const comments = getCommentsByPostId(params.postId);

  const renderContent = () => {
    switch (post.type) {
      case 'image':
        return (
          <div className="relative w-full aspect-video mt-4 rounded-md overflow-hidden">
            <Image 
              src={post.content} 
              alt={post.title} 
              fill 
              className="object-contain" 
              data-ai-hint="post content"
            />
          </div>
        );
      case 'link':
        return (
          <a href={post.content} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 mt-4 text-lg text-primary hover:underline break-all">
            <LinkIcon className="h-5 w-5" />
            {post.content}
          </a>
        );
      case 'text':
      default:
        return <p className="text-base text-foreground/90 mt-4 whitespace-pre-wrap">{post.content}</p>;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-6 flex-grow w-full">
         <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
            <div className="md:col-span-2 lg:col-span-3">
              <Card>
                <div className="flex">
                  <div className="hidden sm:flex flex-col items-center p-2 bg-muted/50">
                    <VoteButtons initialUpvotes={post.upvotes} initialDownvotes={post.downvotes} layout="vertical" />
                  </div>
                  <div className="flex-grow">
                    <CardHeader className="p-4">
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
                      <h1 className="font-headline text-2xl font-semibold leading-tight mt-2">{post.title}</h1>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                      {renderContent()}
                    </CardContent>
                    <CardFooter className="p-4 pt-2 flex items-center gap-4">
                       <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <MessageSquare className="h-4 w-4" />
                          <span>{post.commentCount} Comments</span>
                      </div>
                       <div className="sm:hidden">
                        <VoteButtons initialUpvotes={post.upvotes} initialDownvotes={post.downvotes} layout="horizontal" />
                      </div>
                    </CardFooter>
                  </div>
                </div>
              </Card>

              <CommentSection postId={post.id} initialComments={comments} />
            </div>
            <div className="md:col-span-1 lg:col-span-1">
                {community && <CommunitySidebar communities={[community]} />}
            </div>
         </div>
      </main>
    </div>
  );
}
