'use client';

import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

const GoogleAnalytics = ({ GA_TRACKING_ID }) => {
    const pathname = usePathname();
    const searchParams = useSearchParams();

    useEffect(() => {
        const url = `${pathname}${searchParams ? `?${searchParams}` : ''}`;
        window.gtag('config', GA_TRACKING_ID, {
            page_path: url,
        });
    }, [pathname, searchParams, GA_TRACKING_ID]);

    return null;
};

export default GoogleAnalytics;
