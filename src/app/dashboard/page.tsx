'use client';
import { useEffect, useState } from "react";
import { useFirestore, useUser, useMemoFirebase } from "@/firebase";
import { doc, collection, query, where, orderBy, limit } from 'firebase/firestore';
import { useDoc, useCollection, WithId } from '@/firebase/firestore/use-collection';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Header } from "@/components/app/Header";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";


interface UserData {
    email: string;
    credits: number;
    referralCode: string;
    plan: string;
}

interface UsageData {
    minutesUsed: number;
    createdAt: {
        toDate: () => Date;
    };
}


export default function DashboardPage() {
    const { user, isUserLoading } = useUser();
    const firestore = useFirestore();
    const router = useRouter();

    const userDocRef = useMemoFirebase(() => {
        if (!firestore || !user) return null;
        return doc(firestore, 'users', user.uid);
    }, [firestore, user]);
    const { data: userData, isLoading: isUserDocLoading } = useDoc<UserData>(userDocRef);

    const usageQuery = useMemoFirebase(() => {
        if (!firestore || !user) return null;
        return query(
            collection(firestore, "usage"),
            where("userId", "==", user.uid),
            orderBy("createdAt", "desc"),
            limit(10)
        );
    }, [firestore, user]);
    const { data: usageData, isLoading: isUsageLoading } = useCollection<UsageData>(usageQuery);
    
    const [origin, setOrigin] = useState('');

    useEffect(() => {
        if (typeof window !== 'undefined') {
            setOrigin(window.location.origin);
        }
    }, []);

    useEffect(() => {
        if (!isUserLoading && !user) {
            router.push('/login');
        }
    }, [isUserLoading, user, router]);

    const isLoading = isUserLoading || isUserDocLoading || isUsageLoading;
    if (isLoading || !user) {
        return (
            <>
                <Header />
                <div className="container mx-auto px-4 py-8 md:py-12">
                    <div className="space-y-4">
                        <Skeleton className="h-8 w-1/4" />
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <Card>
                                <CardHeader>
                                    <Skeleton className="h-5 w-1/3" />
                                    <Skeleton className="h-10 w-1/2 mt-2" />
                                </CardHeader>
                            </Card>
                            <Card>
                                <CardHeader>
                                    <Skeleton className="h-5 w-1/3" />
                                    <Skeleton className="h-10 w-1/2 mt-2" />
                                </CardHeader>
                            </Card>
                             <Card>
                                <CardHeader>
                                    <Skeleton className="h-5 w-1/3" />
                                    <Skeleton className="h-10 w-1/2 mt-2" />
                                    <Skeleton className="h-4 w-full mt-4" />
                                </CardHeader>
                            </Card>
                        </div>
                         <Card>
                            <CardHeader>
                                <Skeleton className="h-6 w-1/4" />
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <Skeleton className="h-16 w-full" />
                                <Skeleton className="h-16 w-full" />
                                <Skeleton className="h-16 w-full" />
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </>
        )
    }

    const referralLink = `${origin}/signup?ref=${userData?.referralCode}`;

    return (
        <>
            <Header />
            <div className="container mx-auto px-4 py-8 md:py-12">
                <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-sm font-medium text-muted-foreground">Current Plan</CardTitle>
                            <CardDescription className="text-4xl font-bold capitalize">{userData?.plan || 'free'}</CardDescription>
                        </CardHeader>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-sm font-medium text-muted-foreground">Credits Balance</CardTitle>
                            <CardDescription className="text-4xl font-bold">{userData?.credits || 0} mins</CardDescription>
                        </CardHeader>
                    </Card>
                     <Card>
                        <CardHeader>
                            <CardTitle className="text-sm font-medium text-muted-foreground">Your Referral Code</CardTitle>
                            <CardDescription className="text-2xl font-semibold">{userData?.referralCode}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">Share this link:</p>
                             <input 
                                readOnly
                                value={referralLink}
                                className="mt-2 w-full bg-secondary p-2 rounded-md border border-border text-sm text-foreground break-all"
                            />
                            <Button size="sm" variant="outline" className="mt-2" onClick={() => navigator.clipboard.writeText(referralLink)}>
                                Copy Link
                            </Button>
                        </CardContent>
                    </Card>
                </div>
                <Card className="mt-8">
                    <CardHeader>
                        <CardTitle>Recent Usage</CardTitle>
                    </CardHeader>
                    <CardContent>
                         {usageData && usageData.length > 0 ? (
                            <div className="space-y-4">
                                {usageData.map((usageItem, idx) => (
                                <div key={idx} className="flex justify-between items-center p-4 border rounded-lg">
                                    <div>
                                        <p className="font-semibold">{usageItem.minutesUsed} minutes used</p>
                                        <p className="text-sm text-muted-foreground">
                                            {usageItem.createdAt?.toDate?.().toLocaleString()}
                                        </p>
                                    </div>
                                </div>
                                ))}
                            </div>
                         ) : (
                             <p className="text-muted-foreground">No usage data yet.</p>
                         )}
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
