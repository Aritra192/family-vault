import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { updateUser } from '@/lib/actions';
import { mockUser } from '@/lib/mock-data';
import { SubmitButton } from '@/components/submit-button';

export default function ProfilePage() {
  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
      <div className="flex items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Profile Management</h1>
          <p className="text-muted-foreground">
            Manage your personal information and security settings.
          </p>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-2">
          <form action={updateUser}>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>Update your photo and personal details here.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-4">
                <Avatar className="h-20 w-20">
                  <AvatarImage src={mockUser.avatarUrl} />
                  <AvatarFallback>{mockUser.initials}</AvatarFallback>
                </Avatar>
                <div className="flex gap-2">
                  <Button>Change</Button>
                  <Button variant="ghost">Remove</Button>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" name="name" defaultValue={mockUser.name} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" name="email" type="email" defaultValue={mockUser.email} />
                </div>
              </div>
            </CardContent>
            <CardFooter className="border-t px-6 py-4">
              <SubmitButton formAction={updateUser} pendingText="Saving...">Save</SubmitButton>
            </CardFooter>
          </form>
        </Card>

        <Card>
           <CardHeader>
            <CardTitle>Security</CardTitle>
            <CardDescription>Manage your password and two-factor authentication.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button className="w-full">Change Password</Button>
            <Separator />
            <div className="space-y-2">
                <Label>Two-Factor Authentication</Label>
                 <p className="text-sm text-muted-foreground">
                    Secure your account with an extra layer of protection.
                </p>
            </div>
             <Button variant="outline" className="w-full">Enable 2FA</Button>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
