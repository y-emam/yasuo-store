/* eslint-disable react-hooks/exhaustive-deps */

"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const { default: LoadingSpinner } = require("@/components/LoadingSpinner");

function Admin() {
    const { data: session } = useSession();
    const router = useRouter();

    useEffect(() => {
        console.log(session);

        if (!session) {
            router.push('/signin');
            return;
        } else if (!session.user.isAdmin) {
            router.push('/admin/dashboard');
            return;
        }

    }, [session]);

    return <LoadingSpinner />;
}

export default Admin;