// needs confirmation of real slot times
export interface InTimeSlot {
  id: string;
  label: string;
  time: string;
  period: "weekday-evening" | "weekend-morning" | "weekend-afternoon";
}

export const IN_TIME_SLOTS: InTimeSlot[] = [
  {
    id: "slot-weekday-1",
    label: "Weekday 4:00 PM to 5:00 PM IST",
    time: "4:00 PM to 5:00 PM IST",
    period: "weekday-evening",
  },
  {
    id: "slot-weekday-2",
    label: "Weekday 5:30 PM to 6:30 PM IST",
    time: "5:30 PM to 6:30 PM IST",
    period: "weekday-evening",
  },
  {
    id: "slot-weekday-3",
    label: "Weekday 7:00 PM to 8:00 PM IST",
    time: "7:00 PM to 8:00 PM IST",
    period: "weekday-evening",
  },
  {
    id: "slot-weekend-1",
    label: "Saturday 10:00 AM to 11:00 AM IST",
    time: "10:00 AM to 11:00 AM IST",
    period: "weekend-morning",
  },
  {
    id: "slot-weekend-2",
    label: "Saturday 11:30 AM to 12:30 PM IST",
    time: "11:30 AM to 12:30 PM IST",
    period: "weekend-morning",
  },
  {
    id: "slot-weekend-3",
    label: "Saturday 4:00 PM to 5:00 PM IST",
    time: "4:00 PM to 5:00 PM IST",
    period: "weekend-afternoon",
  },
  {
    id: "slot-weekend-4",
    label: "Sunday 10:00 AM to 11:00 AM IST",
    time: "10:00 AM to 11:00 AM IST",
    period: "weekend-morning",
  },
  {
    id: "slot-weekend-5",
    label: "Sunday 11:30 AM to 12:30 PM IST",
    time: "11:30 AM to 12:30 PM IST",
    period: "weekend-morning",
  },
  {
    id: "slot-weekend-6",
    label: "Sunday 4:00 PM to 5:00 PM IST",
    time: "4:00 PM to 5:00 PM IST",
    period: "weekend-afternoon",
  },
];
