export type Document = {
  id: string;
  name: string;
  type: 'Aadhar Card' | 'Voter Card' | 'Birth Certificate' | '10th Result' | '12th Result' | 'Driving License' | 'Passport' | 'Other';
  createdAt: string;
  version: number;
  tags: string[];
  sharedWith: { name: string; avatarUrl: string }[];
  description: string;
  fileUrl: string;
};

export type Activity = {
  id: string;
  action: 'Logged In' | 'Uploaded Document' | 'Shared Document' | 'Viewed Document';
  details: string;
  timestamp: string;
  user: {
    name: string;
    avatarUrl: string;
  };
};

export type User = {
  name: string;
  email: string;
  avatarUrl: string;
  initials: string;
};
