import { notFound } from 'next/navigation';
import { Header } from '@/components/layout/header';
import { getCommunityByName, getPosts } from '@/lib/data';
import { PostItem } from '@/components/post-item';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

type BoardPageProps = {
  params: {
    boardName: string;
  };
};

export default function BoardPage({ params }: BoardPageProps) {
  const community = getCommunityByName(params.boardName);
  
  if (!community) {
    notFound();
  }

  const posts = getPosts().filter(p => p.community.id === community.id);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-6 flex-grow">
        <Card className="mb-6 overflow-hidden">
            <div className="h-24 bg-accent" />
            <CardContent className="p-4">
                <div className="flex items-end -mt-12">
                    <Avatar className="h-20 w-20 border-4 border-card">
                        <AvatarImage src={community.iconUrl} alt={community.name} />
                        <AvatarFallback>{community.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="ml-4">
                        <h1 className="font-headline text-3xl font-bold">{community.name}</h1>
                        <p className="text-sm text-muted-foreground">b/{community.name}</p>
                    </div>
                </div>
                 <p className="mt-2 text-sm text-foreground/80">{community.description}</p>
                 <p className="mt-2 text-sm text-muted-foreground">{community.memberCount.toLocaleString()} members</p>
                <div className="mt-4 flex gap-2">
                    <Button>Join</Button>
                     <Link href="/submit" passHref>
                        <Button variant="outline">Create Post</Button>
                    </Link>
                </div>
            </CardContent>
        </Card>

        <div className="space-y-4">
          {posts.length > 0 ? (
            posts.map(post => <PostItem key={post.id} post={post} />)
          ) : (
            <div className="text-center py-12 text-muted-foreground">
                <h3 className="text-xl font-semibold">No posts yet</h3>
                <p>Be the first to share something in b/{community.name}!</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
