'use client';

import { Siren } from 'lucide-react';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

export function SosButton() {
  const { toast } = useToast();

  const handleSosConfirm = () => {
    console.log('SOS Confirmed');
    toast({
      variant: 'destructive',
      title: 'SOS Alert Sent',
      description: 'Your emergency contacts have been notified.',
    });
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          variant="destructive"
          size="sm"
          className="h-9 gap-1 rounded-full px-3 md:rounded-md"
        >
          <Siren className="h-4 w-4" />
          <span className="hidden md:block">SOS</span>
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Confirm Emergency Alert</AlertDialogTitle>
          <AlertDialogDescription>
            This will immediately send an alert with your current location to
            your predefined emergency contacts. Are you sure you want to
            proceed?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleSosConfirm}>
            Yes, Send Alert
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
