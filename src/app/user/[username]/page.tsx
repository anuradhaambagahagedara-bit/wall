import { notFound } from 'next/navigation';
import { Header } from '@/components/layout/header';
import { getUserByName, getPosts, getCommentsByPostId } from '@/lib/data';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PostItem } from '@/components/post-item';
import { Comment } from '@/components/comment';
import { Cake, CalendarDays } from 'lucide-react';

type UserPageProps = {
  params: {
    username: string;
  };
};

export default function UserPage({ params }: UserPageProps) {
  const user = getUserByName(params.username);
  
  if (!user) {
    notFound();
  }

  const userPosts = getPosts().filter(p => p.author.id === user.id);
  // This is a simplified way to get comments. In a real app, you'd query them more efficiently.
  const allPostIds = getPosts().map(p => p.id);
  const userComments = allPostIds.flatMap(postId => getCommentsByPostId(postId))
    .flat() // for replies
    .filter(c => c.author.id === user.id);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-6 flex-grow">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
            <div className="md:col-span-2 lg:col-span-3">
                <Tabs defaultValue="posts">
                    <TabsList>
                        <TabsTrigger value="posts">Posts</TabsTrigger>
                        <TabsTrigger value="comments">Comments</TabsTrigger>
                    </TabsList>
                    <TabsContent value="posts" className="mt-4 space-y-4">
                        {userPosts.length > 0 ? (
                            userPosts.map(post => <PostItem key={post.id} post={post} />)
                        ) : (
                            <p className="text-muted-foreground text-center py-8">This user hasn't posted anything yet.</p>
                        )}
                    </TabsContent>
                    <TabsContent value="comments" className="mt-4">
                        <Card>
                            <CardContent className="pt-6 space-y-6">
                                {userComments.length > 0 ? (
                                    userComments.map(comment => <Comment key={comment.id} comment={comment} />)
                                ) : (
                                    <p className="text-muted-foreground text-center py-8">This user hasn't commented on anything yet.</p>
                                )}
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
            <div className="md:col-span-1 lg:col-span-1">
                 <Card>
                    <CardHeader className="items-center text-center">
                        <Avatar className="h-24 w-24 border-4 border-primary/50">
                            <AvatarImage src={user.avatarUrl} alt={user.name} />
                            <AvatarFallback className="text-3xl">{user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <h2 className="font-headline text-2xl font-bold pt-2">{user.name}</h2>
                        <p className="text-sm text-muted-foreground">u/{user.name}</p>
                    </CardHeader>
                    <CardContent className="text-sm text-muted-foreground space-y-2">
                         <div className="flex items-center gap-2">
                           <Cake className="h-4 w-4" />
                           <span>Cake day</span>
                           <span className="font-medium text-foreground ml-auto">October 26, 2023</span>
                         </div>
                         <div className="flex items-center gap-2">
                           <CalendarDays className="h-4 w-4" />
                           <span>Joined</span>
                           <span className="font-medium text-foreground ml-auto">1 year ago</span>
                         </div>
                    </CardContent>
                </Card>
            </div>
        </div>
      </main>
    </div>
  );
}
