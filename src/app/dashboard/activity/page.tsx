import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { mockActivities } from '@/lib/mock-data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { formatDistanceToNow } from 'date-fns';

const getActivityBadge = (action: string) => {
  switch (action) {
    case 'Logged In':
      return <Badge variant="default">Login</Badge>;
    case 'Uploaded Document':
      return <Badge variant="secondary" className="bg-blue-100 text-blue-800">Upload</Badge>;
    case 'Shared Document':
      return <Badge variant="secondary" className="bg-green-100 text-green-800">Share</Badge>;
    case 'Viewed Document':
       return <Badge variant="outline">View</Badge>;
    default:
      return <Badge variant="outline">System</Badge>;
  }
}

export default function ActivityPage() {
  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
      <div className="flex items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Activity Log</h1>
          <p className="text-muted-foreground">
            An audit trail of all actions within your vault.
          </p>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Showing the last {mockActivities.length} events.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Details</TableHead>
                <TableHead className="text-right">Time</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockActivities.map((activity) => (
                <TableRow key={activity.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                       <Avatar className="h-8 w-8">
                        <AvatarImage src={activity.user.avatarUrl} />
                        <AvatarFallback>U</AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{activity.user.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>{getActivityBadge(activity.action)}</TableCell>
                  <TableCell>{activity.details}</TableCell>
                  <TableCell className="text-right text-muted-foreground text-sm">
                    {formatDistanceToNow(new Date(activity.timestamp), { addSuffix: true })}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </main>
  );
}
