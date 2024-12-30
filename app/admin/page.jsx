/* eslint-disable react-hooks/exhaustive-deps */

"use client";

import LoadingSpinner from "@/components/LoadingSpinner";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

function Admin() {
    const { data: session } = useSession();
    const router = useRouter();

    console.log(session);


    useEffect(() => {
        if (!session) {
            router.push('/signin');
            return;
        } else if (session.role === 'admin') {
            router.push('/admin/dashboard');
            return;
        } else {
            router.push('/');
            return;
        }

    }, [session]);

    return <LoadingSpinner />;
}

export default Admin;