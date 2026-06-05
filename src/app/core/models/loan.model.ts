export enum LoanStatus {
  Active = 'Active',
  Returned = 'Returned',
  Overdue = 'Overdue',
}

export interface Loan {
  id: number;
  copyId: string;
  memberId: number;
  loanDate: string;
  dueDate: string;
  returnDate: string | null;
  status: LoanStatus;
  createdAt: string;

  // Populated by includes
  copy?: { id: string; book?: { title: string } };
  member?: { id: number; name: string };
}

export type CreateLoanInput = {
  copyId: string;
  memberId: number;
  dueDate: string;
};
