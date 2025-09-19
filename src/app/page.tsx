import Link from 'next/link';
import { MountainSnow } from 'lucide-react';

import { LoginForm } from '@/components/auth/LoginForm';

export default function LoginPage() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center">
          <MountainSnow className="h-12 w-12 text-primary" />
          <h1 className="mt-4 text-3xl font-bold text-primary">
            TravelWise Companion
          </h1>
          <p className="text-muted-foreground">Your smart travel partner</p>
        </div>
        <LoginForm />
        <p className="mt-4 text-center text-sm text-muted-foreground">
          Don't have an account?{' '}
          <Link
            href="/signup"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
