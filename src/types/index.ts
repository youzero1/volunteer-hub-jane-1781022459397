export type HelpCategory = 'Food' | 'Shelter' | 'Medical' | 'Financial';

export type RequestStatus = 'Pending' | 'Verified' | 'Resolved';

export type HelpRequest = {
  id: string;
  volunteerId: string;
  volunteerName: string;
  needyPersonName: string;
  category: HelpCategory;
  location: string;
  description: string;
  status: RequestStatus;
  createdAt: string;
};

export type Volunteer = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  joinedAt: string;
};

export type AuthState = {
  isLoggedIn: boolean;
  volunteer: Volunteer | null;
};
