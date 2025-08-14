
'use client';

import { useState } from 'react';
import { Button } from './ui/button';
import { Bot, X } from 'lucide-react';
import OrderAssistantChat from './order-assistant-chat';
import { AnimatePresence, motion } from 'framer-motion';

export default function OrderAssistantTrigger() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <div className="fixed bottom-6 right-6 z-50">
                <Button
                    size="lg"
                    className="rounded-full h-16 w-16 shadow-lg"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle AI Assistant"
                >
                    <AnimatePresence>
                    {isOpen ? (
                        <motion.div
                            key="close"
                            initial={{ scale: 0, rotate: 90 }}
                            animate={{ scale: 1, rotate: 0 }}
                            exit={{ scale: 0, rotate: 90 }}
                        >
                            <X className="h-8 w-8" />
                        </motion.div>
                    ) : (
                        <motion.div
                            key="open"
                            initial={{ scale: 0, rotate: -90 }}
                            animate={{ scale: 1, rotate: 0 }}
                            exit={{ scale: 0, rotate: -90 }}
                        >
                            <Bot className="h-8 w-8" />
                        </motion.div>
                    )}
                    </AnimatePresence>
                </Button>
            </div>
            
            <AnimatePresence>
                {isOpen && (
                     <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 50, scale: 0.9 }}
                        transition={{ duration: 0.2, ease: 'easeOut' }}
                        className="fixed bottom-24 right-6 z-50"
                     >
                        <OrderAssistantChat />
                     </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

