import {createContext,useContext,useMemo,useState,type ReactNode} from 'react';
import type {Profile} from '../types';
type Ctx={profile:Profile|null;token:string|null;city:string;setCity:(v:string)=>void;signIn:(token:string,profile:Profile)=>void;signOut:()=>void;toast:(message:string)=>void;notice:string|null};
const Context=createContext<Ctx|null>(null);
export function AppProvider({children}:{children:ReactNode}){const [profile,setProfile]=useState<Profile|null>(()=>{try{return JSON.parse(localStorage.getItem('spotlight_profile')||'null')}catch{return null}});const [token,setToken]=useState<string|null>(()=>localStorage.getItem('spotlight_token'));const [city,setCity]=useState('Bengaluru');const [notice,setNotice]=useState<string|null>(null);
 const toast=(message:string)=>{setNotice(message);window.setTimeout(()=>setNotice(null),3600)};
 const signIn=(t:string,p:Profile)=>{localStorage.setItem('spotlight_token',t);localStorage.setItem('spotlight_profile',JSON.stringify(p));setToken(t);setProfile(p)};
 const signOut=()=>{localStorage.removeItem('spotlight_token');localStorage.removeItem('spotlight_profile');setToken(null);setProfile(null)};
 const value=useMemo(()=>({profile,token,city,setCity,signIn,signOut,toast,notice}),[profile,token,city,notice]);return <Context.Provider value={value}>{children}</Context.Provider>}
export function useApp(){const value=useContext(Context);if(!value)throw new Error('useApp must be used inside AppProvider');return value;}
