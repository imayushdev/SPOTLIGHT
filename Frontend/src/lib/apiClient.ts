import type { ApiError, Booking, Movie, Profile, Show, Theatre } from '../types';
const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';
const TOKEN_KEY='spotlight_token';
export class ApiException extends Error { status:number; constructor(message:string,status:number){super(message);this.status=status;} }
async function request<T>(path:string, options:RequestInit={}, protectedCall=false):Promise<T>{
  const headers=new Headers(options.headers); if(options.body!==undefined) headers.set('Content-Type','application/json');
  if(protectedCall){const token=localStorage.getItem(TOKEN_KEY); if(token) headers.set('Authorization',`Bearer ${token}`);}
  const response=await fetch(`${BASE_URL}${path}`,{...options,headers});
  if(protectedCall && response.status===401){localStorage.removeItem(TOKEN_KEY);localStorage.removeItem('spotlight_profile');window.location.assign('/login');throw new ApiException('Your session has expired. Please sign in again.',401);}
  const raw=await response.text(); let data:unknown=null; try{data=raw?JSON.parse(raw):null;}catch{data=raw;}
  if(!response.ok){const err=(data||{}) as ApiError;throw new ApiException(err.message||`Request failed (${response.status})`,response.status);}
  return data as T;
}
export const api={
  movies:()=>request<Movie[]>('/api/v1/movies'),
  theatres:(city:string)=>request<Theatre[]>(`/api/v1/theatres?city=${encodeURIComponent(city)}`),
  shows:(city:string,date:string)=>request<Show[]>(`/api/v1/shows?city=${encodeURIComponent(city)}&date=${encodeURIComponent(date)}`),
  register:(body:{name:string;email:string;phone:string;password:string})=>request<Profile>('/api/v1/profiles',{method:'POST',body:JSON.stringify(body)}),
  login:(body:{identifier:string;password:string})=>request<{token:string;expiresInSeconds:number;profile:Profile}>('/api/v1/profiles/login',{method:'POST',body:JSON.stringify(body)}),
  book:(showId:number,profileId:number,seatLabels:string[])=>request<Booking>(`/api/v1/bookings/shows/${showId}`,{method:'POST',body:JSON.stringify({profileId,seatLabels})},true),
  cancel:(bookingId:number,profileId:number)=>request<Booking>(`/api/v1/bookings/${bookingId}/cancel`,{method:'POST',body:JSON.stringify(profileId)},true),
  bookings:(profileId:number)=>request<Booking[]>(`/api/v1/profiles/${profileId}/bookings`,{},true),
  booking:(id:number)=>request<Booking>(`/api/v1/bookings/${id}`,{},true)
};
