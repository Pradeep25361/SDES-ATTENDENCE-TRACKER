
export interface Subject {
  name: string;
  present: number;
  total: number;
  percentage: number;
}

export interface Student {
  hallticket: string;
  studentName: string;
  section: string;
  percentage: number;
  totalPresent: number;
  totalPeriods: number;
  subjects: Subject[];
}
