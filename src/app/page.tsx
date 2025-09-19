import { Header } from '@/components/layout/header';
import { CommunitySidebar } from '@/components/community-sidebar';
import { PostItem } from '@/components/post-item';
import { getPosts, getCommunities } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Flame, Rocket, TrendingUp } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const posts = getPosts();
  const communities = getCommunities();

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="container mx-auto px-4 py-6 flex-grow w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
          <div className="md:col-span-2 lg:col-span-3">
            <div className="flex flex-col sm:flex-row gap-4 justify-between sm:items-center mb-4">
              <Tabs defaultValue="popular" className="w-full sm:w-auto">
                <TabsList>
                  <TabsTrigger value="popular"><Rocket />Popular</TabsTrigger>
                  <TabsTrigger value="hot"><Flame/>Hot</TabsTrigger>
                  <TabsTrigger value="new"><TrendingUp/>New</TabsTrigger>
                </TabsList>
              </Tabs>
               <Link href="/submit" passHref>
                  <Button className="w-full sm:w-auto">Create Post</Button>
                </Link>
            </div>
            <div className="space-y-4">
              {posts.map(post => (
                <PostItem key={post.id} post={post} />
              ))}
            </div>
          </div>
          <div className="md:col-span-1 lg:col-span-1">
            <CommunitySidebar communities={communities} />
          </div>
        </div>
      </main>
    </div>
  );
}
