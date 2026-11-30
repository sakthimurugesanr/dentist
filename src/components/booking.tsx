"use client";

import dynamic from "next/dynamic";
import { createContext, useCallback, useContext, useState } from "react";

const AppointmentDrawer = dynamic(() => import("./booking-drawer"), {
  ssr: false,
  loading: () => (
    <div className="booking-loading" role="status">
      Loading appointment form…
    </div>
  ),
});

const BookingContext = createContext<(() => void) | null>(null);

export function BookingTrigger({
  children,
  className,
  onOpen,
}: {
  children: React.ReactNode;
  className?: string;
  onOpen?: () => void;
}) {
  const open = useContext(BookingContext);
  return (
    <button
      type="button"
      className={className ?? "button"}
      aria-haspopup="dialog"
      onClick={() => {
        onOpen?.();
        open?.();
      }}
    >
      {children}
    </button>
  );
}

export function BookingProvider({
  children,
  online,
}: {
  children: React.ReactNode;
  online: boolean;
}) {
  const [requested, setRequested] = useState(false);
  const [open, setOpen] = useState(false);
  const openDrawer = useCallback(() => {
    setRequested(true);
    setOpen(true);
  }, []);
  const closeDrawer = useCallback(() => setOpen(false), []);

  return (
    <BookingContext.Provider value={openDrawer}>
      {children}
      {requested && (
        <AppointmentDrawer open={open} online={online} onClose={closeDrawer} />
      )}
    </BookingContext.Provider>
  );
}
