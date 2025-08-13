
'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from './ui/button';
import type { User } from '@/hooks/use-auth';

const WelcomeHug = () => (
    <svg viewBox="0 0 100 100" className="h-24 w-24 text-primary animate-in zoom-in-50 duration-500">
        <style>{`
      @keyframes hug-arm-left {
        0%, 100% { transform: rotate(10deg) translateY(-5px) translateX(2px); }
        50% { transform: rotate(-30deg) translateY(10px) translateX(-5px); }
      }
      @keyframes hug-arm-right {
        0%, 100% { transform: rotate(-10deg) translateY(-5px) translateX(-2px); }
        50% { transform: rotate(30deg) translateY(10px) translateX(5px); }
      }
      .hug-arm-left { animation: hug-arm-left 2s ease-in-out infinite; transform-origin: bottom right; }
      .hug-arm-right { animation: hug-arm-right 2s ease-in-out infinite; transform-origin: bottom left; }
    `}</style>
        <g transform="translate(0, -5)">
            <circle cx="50" cy="35" r="12" fill="currentColor" />
            <path d="M 35 50 C 35 60, 65 60, 65 50 Q 50 80, 35 50 Z" fill="currentColor" />
            <path className="hug-arm-left" d="M 40 60 C 20 60, 10 80, 30 85 Q 45 75, 40 60 Z" fill="currentColor" />
            <path className="hug-arm-right" d="M 60 60 C 80 60, 90 80, 70 85 Q 55 75, 60 60 Z" fill="currentColor" />
        </g>
    </svg>
);

interface WelcomeDialogProps {
    user: User | null;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export default function WelcomeDialog({ user, open, onOpenChange }: WelcomeDialogProps) {
    if (!user) return null;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md text-center" onPointerDownOutside={(e) => e.preventDefault()}>
                <DialogHeader>
                    <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-primary/10">
                        <WelcomeHug />
                    </div>
                    <DialogTitle className="text-2xl font-bold mt-4">Welcome Back, {user.displayName}!</DialogTitle>
                    <DialogDescription>
                        We're so happy to see you again. Get ready for a delicious journey!
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter className="sm:justify-center">
                    <Button type="button" onClick={() => onOpenChange(false)} className="w-full sm:w-auto">
                        Continue
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
