import { createClient } from "https://esm.sh/@supabase/supabase-js@2.57.0";
import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from "./supabase-config.js";
export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
export async function requireAdmin(){
 const {data:{session},error}=await supabase.auth.getSession();
 if(error||!session)return {ok:false};
 const {data:{user},error:userError}=await supabase.auth.getUser();
 if(userError||!user||user.app_metadata?.role!=="admin"){await supabase.auth.signOut();return {ok:false};}
 return {ok:true,user};
}
