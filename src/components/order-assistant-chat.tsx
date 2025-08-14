
'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Send, Bot, User, Loader2, Wand2 } from 'lucide-react';
import { orderAssistant } from '@/ai/flows/order-assistant';
import { ScrollArea } from './ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { useAuth } from '@/hooks/use-auth';

interface Message {
    id: string;
    text: string;
    sender: 'user' | 'bot';
}

export default function OrderAssistantChat() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { user } = useAuth();
    const scrollAreaRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        if(scrollAreaRef.current) {
            scrollAreaRef.current.scrollTo({
                top: scrollAreaRef.current.scrollHeight,
                behavior: 'smooth'
            });
        }
    }

    useEffect(() => {
        scrollToBottom();
    }, [messages]);
    
    useEffect(() => {
        setMessages([
            { id: '1', text: "Hello! I'm your AI ordering assistant. How can I help you find your next meal?", sender: 'bot' }
        ]);
    }, []);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage: Message = { id: `user-${Date.now()}`, text: input, sender: 'user' };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const botResponse = await orderAssistant(input);
            const botMessage: Message = { id: `bot-${Date.now()}`, text: botResponse, sender: 'bot' };
            setMessages(prev => [...prev, botMessage]);
        } catch (error) {
            console.error('Error calling order assistant:', error);
            const errorMessage: Message = { id: `bot-${Date.now()}`, text: "Sorry, I'm having trouble connecting. Please try again later.", sender: 'bot' };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    const suggestedPrompts = [
        "Find me something spicy",
        "What's the best jollof?",
        "Show me restaurants that serve suya"
    ];

    const handleSuggestionClick = async (prompt: string) => {
        const userMessage: Message = { id: `user-${Date.now()}`, text: prompt, sender: 'user' };
        setMessages(prev => [...prev, userMessage]);
        setIsLoading(true);

        try {
            const botResponse = await orderAssistant(prompt);
            const botMessage: Message = { id: `bot-${Date.now()}`, text: botResponse, sender: 'bot' };
            setMessages(prev => [...prev, botMessage]);
        } catch (error) {
            console.error('Error calling order assistant:', error);
            const errorMessage: Message = { id: `bot-${Date.now()}`, text: "Sorry, I'm having trouble connecting. Please try again later.", sender: 'bot' };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <Card className="w-[380px] h-[550px] shadow-2xl flex flex-col">
            <CardHeader className="flex flex-row items-center gap-3">
                <Bot className="h-8 w-8 text-primary" />
                <div>
                    <CardTitle>AI Food Assistant</CardTitle>
                    <CardDescription>Your personal guide to delicious food.</CardDescription>
                </div>
            </CardHeader>
            <CardContent className="flex-grow p-0 overflow-hidden">
                <ScrollArea className="h-full" ref={scrollAreaRef}>
                    <div className="p-6 space-y-6">
                    {messages.map(msg => (
                        <motion.div
                            key={msg.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : ''}`}
                        >
                            {msg.sender === 'bot' && (
                                <Avatar className="h-8 w-8 border-2 border-primary/50">
                                    <AvatarFallback><Bot /></AvatarFallback>
                                </Avatar>
                            )}
                            <div className={`rounded-lg px-4 py-2 max-w-[80%] ${msg.sender === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                                <p className="text-sm">{msg.text}</p>
                            </div>
                             {msg.sender === 'user' && (
                                <Avatar className="h-8 w-8">
                                    <AvatarImage src={user ? `https://placehold.co/40x40/000000/FFFFFF?text=${user.displayName?.charAt(0)}` : ''} />
                                    <AvatarFallback><User /></AvatarFallback>
                                </Avatar>
                            )}
                        </motion.div>
                    ))}
                     {isLoading && (
                        <div className="flex items-start gap-3">
                            <Avatar className="h-8 w-8 border-2 border-primary/50">
                                <AvatarFallback><Bot /></AvatarFallback>
                            </Avatar>
                            <div className="rounded-lg px-4 py-3 bg-muted">
                                <Loader2 className="h-5 w-5 animate-spin" />
                            </div>
                        </div>
                    )}
                    {messages.length <= 1 && !isLoading && (
                        <div className="space-y-4 pt-4">
                           {suggestedPrompts.map((prompt) => (
                                <Button key={prompt} variant="outline" size="sm" className="w-full justify-start h-auto py-2" onClick={() => handleSuggestionClick(prompt)}>
                                    <Wand2 className="mr-2 shrink-0"/>
                                    <span className="whitespace-normal text-left">{prompt}</span>
                                </Button>
                           ))}
                        </div>
                    )}
                    </div>
                </ScrollArea>
            </CardContent>
            <CardFooter>
                <form onSubmit={handleSendMessage} className="flex w-full items-center space-x-2">
                    <Input 
                        placeholder="Type a message..."
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        disabled={isLoading}
                        autoComplete="off"
                    />
                    <Button type="submit" size="icon" disabled={isLoading || !input.trim()}>
                        {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                    </Button>
                </form>
            </CardFooter>
        </Card>
    );
}

