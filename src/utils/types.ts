export interface IUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  username: string;
  bio?: string;
  website?: string;
  location?: string;
  birthDate?: string;
  createdAt: string;
  updatedAt: string;
  photoUrl?: string;
  isPrivate: boolean;
  coverPhotoUrl?: string;
}

export interface IPost {
  id: string;
  createdAt: string;
  updatedAt: string;
  owner: IUser;
  placement: IUser;
  content: string;
  description: string;
  media: Media[];
}

export interface Media {
  id: string;
  type: MediaType;
  uri: string;
}

export enum MediaType {
  IMAGE = 'IMAGE',
  VIDEO = 'VIDEO',
  AUDIO = 'AUDIO'
}

export interface IComment {
  id: string;
  createdAt: string;
  updatedAt: string;
  text: string;
  user: IUser;
  postId: string;
  parentCommentId?: string;
  likeIds?: string[];
}