"use client";

import { useState } from 'react';
import { Header } from '@/components/layout/header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Text, Image as ImageIcon, Link as LinkIcon } from 'lucide-react';
import { getCommunities } from '@/lib/data';
import { useRouter } from 'next/navigation';

export default function SubmitPage() {
  const communities = getCommunities();
  const router = useRouter();
  const [selectedCommunity, setSelectedCommunity] = useState('');
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would handle form submission here.
    // For now, we'll just redirect to the selected community page.
    if(selectedCommunity) {
      router.push(`/b/${selectedCommunity}`);
    } else {
      router.push('/');
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8 flex-grow max-w-3xl">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Create a Post</CardTitle>
            <CardDescription>Share your thoughts with a community.</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label className="text-sm font-medium mb-2 block">Choose a community</label>
                 <Select onValueChange={setSelectedCommunity} value={selectedCommunity}>
                    <SelectTrigger className="w-full sm:w-[280px]">
                        <SelectValue placeholder="Select a community" />
                    </SelectTrigger>
                    <SelectContent>
                        {communities.map(c => (
                            <SelectItem key={c.id} value={c.name}>b/{c.name}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
              </div>

              <Tabs defaultValue="text" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="text"><Text className="mr-2"/>Text Post</TabsTrigger>
                  <TabsTrigger value="image"><ImageIcon className="mr-2"/>Image</TabsTrigger>
                  <TabsTrigger value="link"><LinkIcon className="mr-2"/>Link</TabsTrigger>
                </TabsList>
                <div className="mt-4 p-4 border rounded-md min-h-[200px]">
                    <Input 
                        placeholder="Title" 
                        className="text-lg font-semibold border-0 shadow-none px-1 focus-visible:ring-0"
                        required
                    />
                     <TabsContent value="text">
                        <Textarea 
                            placeholder="What's on your mind?"
                            className="mt-2 min-h-[150px] border-0 shadow-none px-1 focus-visible:ring-0"
                        />
                    </TabsContent>
                    <TabsContent value="image">
                        <Input 
                            placeholder="Image URL"
                            className="mt-2"
                            type="url"
                        />
                    </TabsContent>
                    <TabsContent value="link">
                         <Input 
                            placeholder="URL"
                            className="mt-2"
                            type="url"
                        />
                    </TabsContent>
                </div>
              </Tabs>
              
              <div className="flex justify-end">
                <Button type="submit" disabled={!selectedCommunity}>Post</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
