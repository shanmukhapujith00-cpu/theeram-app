import Link from 'next/link';
import { MountainSnow } from 'lucide-react';
import { SignUpForm } from '@/components/auth/SignUpForm';

export default function SignupPage() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center">
          <MountainSnow className="h-12 w-12 text-primary" />
          <h1 className="mt-4 text-3xl font-bold text-primary">
            Create an Account
          </h1>
          <p className="text-muted-foreground">Join TravelWise Companion</p>
        </div>
        <SignUpForm />
        <p className="mt-4 text-center text-sm text-muted-foreground">
          Already have an account?{' '}
          <Link
            href="/"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
