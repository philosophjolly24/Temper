import {
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";
// framer motion
import { AnimatePresence, easeInOut, motion } from "framer-motion";
// components
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { Textarea } from "@/components/ui/textarea";
import validator from "validator";
import { Button } from "@/components/ui/button";
import ColourPicker from "@/components/ui/ColourPicker";

// utils

import { notify } from "@/utils/notify";
import {
  CreateRoutine,
  type RoutineFields,
} from "@/database/routine/addRoutine";
// interfaces
interface SlideModalProps {
  children?: ReactNode;
  slideOpen: boolean;
  slideMounted: boolean;
  routineType: "checkList" | "measurable" | null;
  setSlideMounted: React.Dispatch<React.SetStateAction<boolean>>;
  setSlideOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

// constant
const frequencies = [
  "Every day",
  "Every 2 days",
  "Every 3 days",
  "Every 4 days",
  "Every 5 days",
  "Every 6 days",
];

// slide modal component
export default function SlideModal({
  slideOpen,
  slideMounted,
  setSlideMounted,
  routineType,
  setSlideOpen,
}: SlideModalProps) {
  return (
    <>
      {/* slide animation  */}
      <AnimatePresence>
        {slideMounted && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: slideOpen ? 0 : "100%" }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.3, ease: easeInOut }}
            onAnimationComplete={() => {
              if (!slideOpen) setSlideMounted(false); // unmount after animation
            }}
            className={`z-40 fixed bottom-0 inset-x-0 w-svw ${routineType === "measurable" ? ` h-[90dvh]` : ` h-[80dvh]`} bg-white rounded-md`}
            onClick={(e) => {
              e.stopPropagation();
            }}
          >
            <CreateListFields
              routineType={routineType}
              setSlideOpen={setSlideOpen}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

interface CreateListFieldsProps {
  routineType: string | null;
  setSlideOpen: Dispatch<SetStateAction<boolean>>;
}
// checkList field component
function CreateListFields({
  routineType,
  setSlideOpen,
}: CreateListFieldsProps) {
  const [theme, setTheme] = useState("red");
  const [name, setName] = useState("");
  const [frequency, setFrequency] = useState("");
  const [notes, setNotes] = useState("");
  const [goal, setGoal] = useState("");
  const [unit, setUnit] = useState("");
  // field empty validation states
  const [isNameEmpty, setIsNameEmpty] = useState(false);
  const [isFrequencyEmpty, setIsFrequencyEmpty] = useState(false);
  const [isGoalEmpty, setIsGoalEmpty] = useState(false);
  const [isUnitEmpty, setIsUnitEmpty] = useState(false);

  function validateFields({ name, frequency, goal, unit }: RoutineFields) {
    // set to true initially
    let isEmpty = true;
    if (routineType === "checkList") {
      if (name.trim() !== "" && frequency.trim() !== "") isEmpty = false;
    } else if (routineType === "measurable" && goal && unit) {
      if (
        name.trim() !== "" &&
        frequency.trim() !== "" &&
        goal.trim() !== "" &&
        unit.trim() !== ""
      )
        isEmpty = false;
    }
    return isEmpty;
  }

  return (
    <div className=" flex flex-col gap-3 h-full mx-3 ">
      <h2 className="text-[28px] text-center pb-3 pt-2">
        Create A New Routine
      </h2>
      {/* theme */}
      <form>
        <Field className="w-full">
          <ColourPicker theme={theme} setTheme={setTheme} />
        </Field>
        <div className=" h-full flex flex-col items-center justify-center gap-4 grow  ">
          {/* name */}
          <Field>
            <FieldLabel htmlFor="input-field-name">Name</FieldLabel>
            <Input
              aria-invalid={isNameEmpty}
              id="input-field-name"
              type="text"
              placeholder="e.g hiking"
              className={`grow border-zinc-600/60 h-12 text-lg `}
              onChange={(e) => {
                setName(e.target.value);
              }}
            />
          </Field>
          {routineType === "measurable" && (
            <div className="flex gap-4">
              <Field>
                <FieldLabel htmlFor="input-field-goal">Goal</FieldLabel>
                <Input
                  aria-invalid={isGoalEmpty}
                  id="input-field-goal"
                  type="text"
                  placeholder="2"
                  className="grow border-zinc-600/60 h-12 text-lg"
                  onChange={(e) => {
                    if (validator.isInt(e.target.value))
                      setGoal(e.target.value);
                    else {
                      notify.error("goal must be a number");
                      e.target.value = "";
                    }
                  }}
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="input-field-unit">Unit</FieldLabel>
                <Input
                  aria-invalid={isUnitEmpty}
                  id="input-field-unit"
                  type="text"
                  placeholder="km"
                  className="grow border-zinc-600/60 h-12 text-lg"
                  onChange={(e) => setUnit(e.target.value)}
                />
              </Field>
            </div>
          )}

          <Field>
            <FieldLabel htmlFor="input-field-frequency">frequency</FieldLabel>
            <Combobox items={frequencies} id="input-fields-frequency">
              <ComboboxInput
                placeholder="choose the routines frequency"
                className={"border-zinc-600/60 h-12 text-lg"}
                aria-invalid={isFrequencyEmpty}
              />
              <ComboboxContent>
                <ComboboxEmpty>No items found</ComboboxEmpty>
                <ComboboxList>
                  {(item) => (
                    <ComboboxItem
                      key={item}
                      value={item}
                      onClick={() => setFrequency(item)}
                    >
                      {item}
                    </ComboboxItem>
                  )}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
          </Field>

          <Field>
            <FieldLabel htmlFor="input-field-notes">{`Notes (optional)`}</FieldLabel>
            <Textarea
              id="input-field-notes"
              placeholder="Type your notes here"
              className="h-24 border border-zinc-600/60 text-lg"
              onChange={(e) => setNotes(e.target.value)}
            />
          </Field>

          <Button
            className="h-12 w-64 text-2xl tracking-wider"
            type="button"
            onClick={async () => {
              // validate the fields
              const isEmpty = validateFields({
                name,
                frequency,
                goal,
                unit,
                theme,
              });
              // DEBUG
              // console.log("Empty Fields:", isEmpty);
              // console.log({ name, frequencyField, routineType });

              // if all fields are filled
              if (!isEmpty) {
                const { data, error } = await CreateRoutine({
                  name,
                  frequency,
                  goal,
                  unit,
                  notes,
                  theme,
                });
                if (data) {
                  notify.success(`routine was added to list`);
                }
                if (error) {
                  notify.error(`an error occurred`);
                }
                console.log(data, error);
                // close modal window
                setSlideOpen(false);
              } else {
                // highlight fields that are empty
                if (name.trim() === "") setIsNameEmpty(true);
                if (frequency.trim() === "") setIsFrequencyEmpty(true);
                if (goal.trim() === "") setIsGoalEmpty(true);
                if (unit.trim() === "") setIsUnitEmpty(true);
                notify.error(`fields may not be empty`);
              }
            }}
          >
            Save
          </Button>
        </div>
      </form>
    </div>
  );
}
