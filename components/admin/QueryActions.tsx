"use client";

import { useEffect, useTransition } from "react";
import { removeQuery, setQueryStatus } from "@/app/admin/actions";

export function AutoRead({ id, status }: { id: string; status: string }) {
  useEffect(() => {
    if (status === "new") setQueryStatus(id, "read");
  }, [id, status]);
  return null;
}

export default function QueryActions({ id, status }: { id: string; status: "new" | "read" }) {
  const [pending, start] = useTransition();
  return (
    <div className="adm-actions">
      <button className="btn" disabled={pending} onClick={() => start(() => setQueryStatus(id, status === "new" ? "read" : "new"))}>
        {status === "new" ? "Mark as read" : "Mark as unread"}
      </button>
      <button
        className="btn danger"
        disabled={pending}
        onClick={() => {
          if (confirm("Delete this enquiry permanently?")) start(() => removeQuery(id));
        }}
      >
        Delete
      </button>
    </div>
  );
}
