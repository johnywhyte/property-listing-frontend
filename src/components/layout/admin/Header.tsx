'use client';

import { SidebarTrigger } from '@/components/ui/sidebar';

import { removeHyphens } from '@/lib/utils';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { usePathname, useSelectedLayoutSegment } from 'next/navigation';
import { Fragment, memo } from 'react';
// import UserButton from './UserButton';

const Header = () => {
  const layoutSegment = useSelectedLayoutSegment(); // e.g. "dashboard" or "super-merchant"

  const pathname = usePathname();
  const segment =
    layoutSegment === 'super-merchant'
      ? 'Invoices'
      : layoutSegment
        ? removeHyphens(layoutSegment)
        : 'Dashboard';

  // Split into clean parts (no empty strings)
  const parts = pathname.split('/').filter(Boolean);

  // If layoutSegment is null (unlikely), fall back to the first part.
  const rootIdx = parts.indexOf(layoutSegment ?? parts[0]);

  // Base/root path segments (e.g. ["dashboard"])
  const baseSegments =
    rootIdx >= 0 ? parts.slice(0, rootIdx + 1) : parts.slice(0, 1);

  // Sub segments after the base (e.g. ["users","edit"])
  const trailSegments = parts.slice(baseSegments.length);

  // Build breadcrumb objects with correct hrefs
  const breadcrumbs = trailSegments.map((seg, i) => {
    const href =
      '/' + [...baseSegments, ...trailSegments.slice(0, i + 1)].join('/');

    const label =
      seg.toLowerCase() === 'complete-kyc'
        ? 'KYC/Compliance Details'
        : seg.replace(/-/g, ' ');
    return { href, label, key: href };
  });

  const baseHref = '/' + baseSegments.join('/');

  return (
    <header className="sticky top-0 z-[20] h-[70px] border-b-[1px] bg-white px-8 py-4">
      <nav className="flex items-center justify-between">
        <div className="flex items-center justify-center gap-1 font-semibold capitalize tracking-[-0.16px] text-[#181D36]">
          <SidebarTrigger />
          {/* Root segment */}
          {breadcrumbs.length > 0 ? (
            <Link href={baseHref}>{segment}</Link>
          ) : (
            <span>{segment}</span>
          )}

          {/* Trail segments */}
          {breadcrumbs.length > 0 && (
            <p className="m-0 flex items-center justify-center gap-1 p-0">
              {breadcrumbs.map(({ key, href, label }, idx) => {
                const isLast = idx === breadcrumbs.length - 1;
                return (
                  <Fragment key={key}>
                    <ChevronRight size={16} strokeWidth={1.75} />
                    {isLast ? (
                      <span
                        className="text-[15px] capitalize"
                        aria-current="page"
                      >
                        {label}
                      </span>
                    ) : (
                      <Link
                        href={href}
                        className="text-[15px] capitalize hover:underline"
                      >
                        {label}
                      </Link>
                    )}
                  </Fragment>
                );
              })}
            </p>
          )}
        </div>
        <div className="flex items-center gap-2">
          {/* <UserButton /> */}
        </div>
      </nav>
    </header>
  );
};

export default memo(Header);
