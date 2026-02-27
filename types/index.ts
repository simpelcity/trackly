export type Status = "Wishlist" | "Applied" | "Phone Screen" | "Interview" | "Offer" | "Rejected";

export type SortKey = "date_applied" | "company";

export interface Application {
  id: number;
  user_id: string;
  company: string;
  role: string;
  link: string;
  date_applied: string;
  status: Status;
  contact: string;
  follow_up: string;
  notes: string;
  created_at: string;
}

export type ApplicationInsert = Omit<Application, "id" | "user_id" | "created_at">;

// Alias for backwards compatibility
export type ApplicationForm = ApplicationInsert;
