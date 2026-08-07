export interface Person {
  firstName: string;
  lastName: string;
}

export interface Venue {
  name: string;
  address: string;
  city: string;
  time: string;
}

export interface WeddingData {
  bride: Person;
  groom: Person;

  weddingDate: string;
  receptionDate: string;

  ceremony: Venue;
  reception: Venue;
}