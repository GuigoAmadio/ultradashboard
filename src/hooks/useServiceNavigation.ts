"use client";

import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { useCallback } from "react";

export interface ServiceNavigationReturn {
  activeService: string | null;
  setActiveService: (service: string) => void;
  clearActiveService: () => void;
  isServiceActive: (service: string) => boolean;
}

export function useServiceNavigation(): ServiceNavigationReturn {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const activeService = searchParams.get("service");

  const setActiveService = useCallback(
    (service: string) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set("service", service);
      router.replace(`${pathname}?${params.toString()}`);
    },
    [searchParams, router, pathname]
  );

  const clearActiveService = useCallback(() => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("service");
    const newUrl = params.toString()
      ? `${pathname}?${params.toString()}`
      : pathname;
    router.replace(newUrl);
  }, [searchParams, router, pathname]);

  const isServiceActive = useCallback(
    (service: string): boolean => {
      return activeService === service;
    },
    [activeService]
  );

  return {
    activeService,
    setActiveService,
    clearActiveService,
    isServiceActive,
  };
}
