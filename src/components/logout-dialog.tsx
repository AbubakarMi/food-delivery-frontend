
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

const CryingAnimation = () => (
    <svg viewBox="0 0 100 100" className="h-24 w-24 text-primary animate-in zoom-in-50 duration-500">
        <style>{`
            @keyframes drop1 { 0% { transform: translateY(-5px); opacity: 1; } 100% { transform: translateY(20px); opacity: 0; } }
            @keyframes drop2 { 0% { transform: translateY(-5px); opacity: 1; } 100% { transform: translateY(20px); opacity: 0; } }
            .tear1 { animation: drop1 1.5s ease-out infinite; }
            .tear2 { animation: drop2 1.5s ease-out infinite 0.5s; }
        `}</style>
        <g transform="translate(0, 5)">
            {/* Head */}
            <circle cx="50" cy="40" r="15" fill="currentColor" />
            {/* Body */}
            <path d="M 35 55 C 35 75, 65 75, 65 55 Z" fill="currentColor" />
            
            {/* Sad Eyes */}
            <path d="M 40 40 Q 42.5 35, 45 40" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round"/>
            <path d="M 55 40 Q 57.5 35, 60 40" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round"/>

            {/* Tears */}
            <path d="M 40 48" className="tear1">
                <animateTransform attributeName="transform" type="translate" values="0 0; 0 20" keyTimes="0; 1" dur="1.5s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="1; 0" keyTimes="0; 1" dur="1.5s" repeatCount="indefinite" />
                <path d="M0 0 C-2 5, 2 5, 0 0 Z" fill="hsl(var(--primary))"/>
            </path>
            <path d="M 60 48" className="tear2">
                 <animateTransform attributeName="transform" type="translate" values="0 0; 0 20" keyTimes="0; 1" dur="1.5s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="1; 0" keyTimes="0; 1" dur="1.5s" repeatCount="indefinite" />
                <path d="M0 0 C-2 5, 2 5, 0 0 Z" fill="hsl(var(--primary))"/>
            </path>
        </g>
    </svg>
);


interface LogoutDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onConfirm: () => void;
}

export default function LogoutDialog({ open, onOpenChange, onConfirm }: LogoutDialogProps) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md text-center">
                <DialogHeader>
                    <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 mb-4">
                        <CryingAnimation />
                    </div>
                    <DialogTitle className="text-2xl font-bold">Bye bye!</DialogTitle>
                    <DialogDescription>
                        Thank you for choosing us. We hope to see you again soon!
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter className="sm:justify-center flex-col-reverse sm:flex-row sm:!space-x-2 gap-2">
                    <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                        Stay
                    </Button>
                    <Button type="button" onClick={onConfirm} variant="destructive">
                        Log Out
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

