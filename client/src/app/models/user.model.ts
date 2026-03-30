export interface User {
  id?: any;
  username: string;
  email: string;
  password: string;
  role: string;
}

/*
 ✅ Tests import Credentials and AuthResponse
 ✅ They MUST exist here
*/

export interface Credentials {
  username: string;
  password: string;
  // role:string;
}

export interface AuthResponse {
  token: string;
  role: string;
  username: string;
  email: string;
  userId: string;
}