'use client';

import { useEffect, useState } from 'react';
import { promptUserForTripDetails, PromptUserForTripDetailsOutput } from '@/ai/flows/prompt-user-for-trip-details';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { BrainCircuit, CheckCircle } from 'lucide-react';
import type { Trip } from '@/types';

type AiNudgeProps = {
  trip: Trip;
};

export function AiNudge({ trip }: AiNudgeProps) {
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState<PromptUserForTripDetailsOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function getTripDetails() {
      if (!trip) return;
      setLoading(true);
      setError(null);
      setResult(null);
      try {
        const output = await promptUserForTripDetails({ tripDescription: trip.description });
        setResult(output);
      } catch (e) {
        console.error(e);
        setError('Failed to get trip details from AI.');
      } finally {
        setLoading(false);
      }
    }
    getTripDetails();
  }, [trip]);

  if (loading) {
    return (
      <div className="space-y-4 p-4">
        <Skeleton className="h-4 w-1/3" />
        <Skeleton className="h-8 w-full" />
        <Skeleton className="h-4 w-1/4" />
        <Skeleton className="h-8 w-full" />
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  if (result) {
    return (
      <div className="p-4">
        <Alert>
          <BrainCircuit className="h-4 w-4" />
          <AlertTitle>AI Suggestion</AlertTitle>
          <AlertDescription className="mt-2 space-y-2">
            <p>Based on your trip, we think it might be:</p>
            <p className="font-semibold capitalize">
              Trip Type: <span className="text-primary">{result.tripType}</span>
            </p>
            {result.purposeDetails && (
              <p className="font-semibold">
                Purpose: <span className="text-primary">{result.purposeDetails}</span>
              </p>
            )}
            <div className="mt-4 flex items-center gap-2 text-sm text-green-600">
                <CheckCircle className="h-4 w-4" />
                <span>Trip details updated! (Simulated)</span>
            </div>
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return null;
}
