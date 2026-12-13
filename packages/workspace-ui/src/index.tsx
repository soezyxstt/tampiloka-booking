import type { ReactElement } from "react";

export interface BookingWorkspaceProps {
  organizationName: string;
  branchName?: string;
  apiBaseUrl: string;
  roleLabel?: string;
}

export function BookingWorkspace({
  organizationName,
  branchName = "Cabang Utama",
  apiBaseUrl,
  roleLabel = "Pengelola",
}: BookingWorkspaceProps): ReactElement {
  return (
    <section data-tampiloka-module="booking-workspace">
      <h2>
        {organizationName} — Booking & Reservasi ({branchName})
      </h2>
      <p>
        Peran: {roleLabel} · API: <code>{apiBaseUrl}</code>
      </p>
    </section>
  );
}
