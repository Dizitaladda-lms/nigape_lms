'use client';

import '@/lib/dom-patch';

export default function ClientWrapper({ children }) {
  return <>{children}</>;
}
