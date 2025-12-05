export type ReferralType = "TU0" | "TU1" | "TU2" | "TU3";

export interface Communication {
  id: string;
  date: string; // ISO string
  patientName: string;
  schoolYear: string;
  currentDentist?: string;
  language: string;
  dateCalled?: string;
  dateEmailed?: string;
  referralType: ReferralType;
  notes?: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

