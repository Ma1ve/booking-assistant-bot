export interface IDaySchedule {
  date: Date | null;
  userCount: number;
  isBlocked: boolean;
}

export interface MonthData {
  label: string;
  days: IDaySchedule[];
}
