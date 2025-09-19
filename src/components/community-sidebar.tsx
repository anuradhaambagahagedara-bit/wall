import type { Community } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Link from 'next/link';
import { Button } from './ui/button';
import { CommunitySuggestions } from './community-suggestions';

type CommunitySidebarProps = {
  communities: Community[];
};

export function CommunitySidebar({ communities }: CommunitySidebarProps) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-lg">Popular Communities</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {communities.slice(0, 5).map((community, index) => (
              <li key={community.id} className="flex items-center justify-between">
                <Link href={`/b/${community.name}`} className="flex items-center gap-3 group">
                  <span className="text-muted-foreground font-bold">{index + 1}</span>
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={community.iconUrl} alt={community.name} />
                    <AvatarFallback>{community.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="text-sm">
                    <p className="font-semibold group-hover:underline">b/{community.name}</p>
                    <p className="text-xs text-muted-foreground">{community.memberCount.toLocaleString()} members</p>
                  </div>
                </Link>
                 <Button variant="outline" size="sm">Join</Button>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
      <CommunitySuggestions allCommunities={communities} />
    </div>
  );
}
