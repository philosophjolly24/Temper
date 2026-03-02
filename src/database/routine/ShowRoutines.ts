
import supabase from "@/utils/supabase";



export async function GetRoutines() {
  const { data: routines, error } = await supabase.from("routines").select("*");
  return routines;
}
