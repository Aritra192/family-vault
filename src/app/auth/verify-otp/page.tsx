import { Shield } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { verifyOtp } from '@/lib/actions';
import { SubmitButton } from '@/components/submit-button';

export default function VerifyOtpPage() {
  return (
    <main className="flex min-h-full items-center justify-center bg-gray-100 dark:bg-gray-900 p-4">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-6">
          <Shield className="h-10 w-10 text-primary" />
        </div>
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold tracking-tight">Check your email</CardTitle>
            <CardDescription>We&apos;ve sent a verification code to your email address.</CardDescription>
          </CardHeader>
          <CardContent>
            <form action={verifyOtp} className="space-y-6">
              <div className="space-y-2 text-center">
                <Label htmlFor="otp">Enter Verification Code</Label>
                <Input
                  id="otp"
                  name="otp"
                  maxLength={6}
                  className="w-48 mx-auto text-center text-2xl tracking-[0.5em] font-mono"
                  placeholder="------"
                  required
                />
              </div>
              <SubmitButton formAction={verifyOtp} className="w-full" pendingText="Verifying...">
                Verify Account
              </SubmitButton>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
