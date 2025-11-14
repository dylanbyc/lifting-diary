"use client";

import { useRouter } from "next/navigation";
import { Calendar } from "@/components/ui/calendar";

interface DateSelectorProps {
  selectedDate: Date;
}

export default function DateSelector({ selectedDate }: DateSelectorProps) {
  const router = useRouter();

  const handleDateSelect = (date: Date | undefined) => {
    if (date) {
      // Format date as YYYY-MM-DD in local timezone
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      const dateStr = `${year}-${month}-${day}`;
      router.push(`/dashboard?date=${dateStr}`);
      router.refresh(); // Force re-fetch from server
    }
  };

  return (
    <Calendar
      mode="single"
      selected={selectedDate}
      onSelect={handleDateSelect}
      className="rounded-md"
    />
  );
}
