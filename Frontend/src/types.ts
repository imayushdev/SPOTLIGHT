export type Profile = { id:number; name:string; eMail:string; phoneNo:string };
export type Movie = { id:number; title:string; Language:string; genre:string; durationTime:number; certificate:string; description:string; posterUrl:string; trailerUrl:string };
export type Theatre = { id:number; name:string; City:string; address:string };
export type Show = { id:number; movie:Movie; theatre:Theatre; StartAt:string; endAt:string; ticketPrice:number; totalSeats:number; availableSeats:number; availableSeatsLabels:string[] };
export type Booking = { id:number; showId:number; profileId:number; movieTitle:string; theatreName:string; customerName:string; customerEmail:string; customerPhone:string; seatLabels:string[]; totalAmount:number; status:'CONFIRMED'|'CANCELLED'; bookedAt:string };
export type ApiError = { timestamp?:string; status?:number; error?:string; message?:string; path?:string };
