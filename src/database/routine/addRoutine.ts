import supabase from "@/utils/supabase";

export type RoutineFields = {
  theme: string;
  name: string;
  frequency: string;
  notes?: string;
  goal?: string;
  unit?: string;
};

export async function CreateRoutine({
  name,
  frequency,
  goal,
  unit,
  notes,
  theme,
}: RoutineFields) {
  const { data, error } = await supabase
    .from("routines")
    .insert([
      {
        name,
        frequency,
        goal: Number(goal),
        unit,
        notes,
        theme,
      },
    ])
    .select();

  return { data, error };
}
