import { createClient } from "https://esm.sh/@supabase/supabase-js@2.57.0";
import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from "./supabase-config.js";
export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
export async function requireAdmin(){
 try{
  const {data:{session},error:sessionError}=await supabase.auth.getSession();
  if(sessionError||!session?.access_token)return {ok:false};
  const {data:{user},error:userError}=await supabase.auth.getUser(session.access_token);
  if(userError||!user||user.id!==session.user.id||user.app_metadata?.role!=="admin"){
   await supabase.auth.signOut();
   return {ok:false};
  }
  return {ok:true,user};
 }catch(error){
  console.error("Admin authentication check failed:",error);
  try{await supabase.auth.signOut();}catch{}
  return {ok:false};
 }
}
