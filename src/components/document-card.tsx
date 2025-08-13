import { FileText, MoreVertical, Clock, Share2, Trash2 } from 'lucide-react';
import type { Document } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';

const getIcon = (type: Document['type']) => {
  switch (type) {
    case 'Passport':
      return <FileText className="h-6 w-6 text-blue-500" />;
    case 'Birth Certificate':
      return <FileText className="h-6 w-6 text-green-500" />;
    case 'Driving License':
      return <FileText className="h-6 w-6 text-yellow-500" />;
    case 'Aadhar Card':
      return <FileText className="h-6 w-6 text-indigo-500" />;
    case 'Voter Card':
      return <FileText className="h-6 w-6 text-orange-500" />;
    case '10th Result':
      return <FileText className="h-6 w-6 text-pink-500" />;
    case '12th Result':
      return <FileText className="h-6 w-6 text-purple-500" />;
    default:
      return <FileText className="h-6 w-6 text-gray-500" />;
  }
};

export function DocumentCard({ doc }: { doc: Document }) {
  return (
    <Card className="flex flex-col">
      <CardHeader className="flex flex-row items-start gap-4 pb-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
          {getIcon(doc.type)}
        </div>
        <div className="flex-1">
          <CardTitle className="text-lg">{doc.name}</CardTitle>
          <CardDescription>Created: {doc.createdAt}</CardDescription>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>
              <Share2 className="mr-2 h-4 w-4" />
              <span>Share</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Clock className="mr-2 h-4 w-4" />
              <span>View History</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="text-destructive">
              <Trash2 className="mr-2 h-4 w-4" />
              <span>Delete</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>
      <CardContent className="flex-grow space-y-4">
         <p className="text-sm text-muted-foreground">{doc.description}</p>
        <div className="flex flex-wrap gap-2">
          {doc.tags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex justify-between items-center">
        <div className="text-sm text-muted-foreground">Version {doc.version}</div>
        <div className="flex items-center -space-x-2">
          {doc.sharedWith.length > 0 && (
            <TooltipProvider>
              {doc.sharedWith.map((member) => (
                <Tooltip key={member.name}>
                  <TooltipTrigger asChild>
                    <Avatar className="h-7 w-7 border-2 border-background">
                      <AvatarImage src={member.avatarUrl} />
                      <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Shared with {member.name}</p>
                  </TooltipContent>
                </Tooltip>
              ))}
            </TooltipProvider>
          )}
        </div>
      </CardFooter>
    </Card>
  );
}
