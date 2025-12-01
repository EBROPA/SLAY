export interface Nominee {
  id: string;
  name: string;
  image: string;
  role: string;
}

export interface Category {
  id: string;
  title: string;
  description: string;
  nominees: Nominee[];
}

export interface Votes {
  [categoryId: string]: string; // categoryId -> nomineeId
}

export type VoteFunction = (categoryId: string, nomineeId: string) => void;
