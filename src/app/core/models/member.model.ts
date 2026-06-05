export enum MemberStatus {
  Active = 'Active',
  Suspended = 'Suspended',
}

export interface Member {
  id: number;
  name: string;
  phone: string;
  email: string;
  status: MemberStatus;
  createdAt: string;
  updatedAt: string;
}

export type CreateMemberInput = Omit<Member, 'id' | 'createdAt' | 'updatedAt'>;
export type UpdateMemberInput = Partial<Omit<CreateMemberInput, 'email'> & { status: MemberStatus }>;
