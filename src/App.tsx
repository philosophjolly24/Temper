import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { motion } from "motion/react";
import SlideModal from "@/components/ui/SlideModal";
import Overlay from "@/components/ui/Overlay";
import RoutineCard, { type themes } from "./components/ui/RoutineCard";
import { FaPlus } from "react-icons/fa6";
import { Toaster } from "react-hot-toast";
import { GetRoutines } from "@/database/routine/ShowRoutines";
import { IoMdArrowRoundBack } from "react-icons/io";
import { SlOptions } from "react-icons/sl";

interface Routine {
  created_at: string;
  frequency: string;
  goal: number;
  id: number;
  longest_streak?: number;
  name: string;
  notes?: string;
  streak_count?: number;
  theme: themes;
  unit?: string;
  updated_at?: string;
  //   change later when account system is in place
  user_id?: string;
}

export default function App() {
  // routine dates
  const today = new Date();
  const month = today.getMonth();

  const monthNames = [
    `January`,
    `Febuary`,
    `March`,
    `April`,
    `May`,
    `June`,
    `July`,
    `August`,
    `Sept`,
    `October`,
    `November`,
    `December`,
  ];

  // 5 day forecast
  const dayForecast = [
    `${today.getDate()}`,
    `${today.getDate() + 1}`,
    `${today.getDate() + 2}`,
    `${today.getDate() + 3}`,
    `${today.getDate() + 4}`,
  ];

  // effects
  useEffect(() => {
    async function data() {
      const data = await GetRoutines();
      setRoutines(data);
    }
    data();
  });

  // states
  const [routineTypeModal, setRoutineTypeModal] = useState(false);
  const [routines, setRoutines] = useState<Routine[] | null>(null);
  const [selectedRoutine, setSelectedRoutine] = useState<Routine | null>(null);
  const [slideMounted, setSlideMounted] = useState(false);
  const [slideOpen, setSlideOpen] = useState(false);
  const [routineType, setRoutineType] = useState<
    "checkList" | "measurable" | null
  >(null);
  return (
    <>
      <Toaster />
      {/* Create routine slide modal */}
      {slideMounted && (
        <Overlay setCloseOverlay={() => setSlideOpen(false)}>
          <SlideModal
            slideMounted={slideMounted}
            setSlideMounted={setSlideMounted}
            slideOpen={slideOpen}
            routineType={routineType}
            setSlideOpen={setSlideOpen}
          ></SlideModal>
        </Overlay>
      )}
      {/* Routine type  modal */}
      {routineTypeModal && (
        <Overlay setCloseOverlay={setRoutineTypeModal}>
          <motion.div
            className="z-10 w-[75%] h-auto flex flex-col gap-5"
            transition={{ duration: 0, delay: 0.3 }}
          >
            <div
              className="bg-white h-24 rounded-md flex flex-col items-center justify-center"
              onClick={(e) => {
                e.stopPropagation();
                setSlideOpen(true);
                setSlideMounted(true);
                setRoutineTypeModal(!routineTypeModal);
                setRoutineType("measurable");
              }}
            >
              <h3 className="w-full text-center text-2xl">measurable</h3>
              <p className="w-full text-center">
                e.g How many push ups did you do?
              </p>
            </div>

            <div
              className="bg-white h-24 rounded-md flex flex-col items-center justify-center"
              onClick={(e) => {
                e.stopPropagation();
                setSlideOpen(true);
                setSlideMounted(true);
                setRoutineTypeModal(!routineTypeModal);
                setRoutineType("checkList");
              }}
            >
              <h3 className="w-full text-center text-2xl pt-2">check list</h3>
              <p className="w-full text-center">
                e.g Did you play 3 Valorant games ?
              </p>
            </div>
          </motion.div>
        </Overlay>
      )}
      {!selectedRoutine ? (
        <main className="flex-col flex w-svw h-svh mx-auto px-3 ">
          {/* logo */}
          <header>
            <img className="mx-auto w-12 h-12" src="logo.svg" alt="logo" />
          </header>
          {/* heading */}
          <div className=" mt-10 flex items-center justify-between w-full h-auto mb-5">
            <h1 className="ml-3 text-3xl  text-center">Routines</h1>
            <FaPlus
              className="h-6 w-6 mr-4"
              onClick={() => {
                setRoutineTypeModal(true);
              }}
            />
          </div>

          {/* date header */}
          <div className="flex flex-row items-center justify-between mb-3 mt-5">
            {/* month */}
            <h2 className="ml-3 w-full max-w-30 uppercase">
              {monthNames[month]}
            </h2>
            {/* 5 day forecast */}
            <ul className="flex gap-3 grow items-center justify-evenly">
              {dayForecast.map((days) => (
                <li key={days}>{days}</li>
              ))}
            </ul>
          </div>
          {/* TESTING : routine cards */}
          {/* red */}
          <ul className="flex gap-2 flex-col max-h-[7] overflow-y-auto rounded-sm mb-4">
            {routines?.map((routine) => {
              return (
                <li key={routine.id}>
                  <RoutineCard
                    onClick={() => {
                      setSelectedRoutine(routine);
                    }}
                    name={routine.name}
                    dates={[true, false, false, false, true]}
                    theme={routine.theme}
                  />
                </li>
              );
            })}
          </ul>
          {/* create routine card */}
        </main>
      ) : (
        <RoutineDetails
          routine={selectedRoutine}
          setSelectedRoutine={setSelectedRoutine}
        ></RoutineDetails>
      )}
    </>
  );
}

// todo: toggle state of the selected routine on click
interface RoutineDetailsProps {
  routine: Routine;
  setSelectedRoutine: Dispatch<SetStateAction<Routine | null>>;
}
function RoutineDetails({ routine, setSelectedRoutine }: RoutineDetailsProps) {
  return (
    <>
      <header>
        <IoMdArrowRoundBack onClick={() => setSelectedRoutine(null)} />
        <h1>{routine.name}</h1>
        <SlOptions />
      </header>
      {/* streak count */}
      <div>
        <h2>
          you are on a <br />
          <strong>{routine.streak_count ?? 12}</strong>
          <br />
          day streak
        </h2>
        {/*  //todo: add more variety */}
        <h3>keep up the good work!</h3>
      </div>
      <hr />
      <h2>history</h2>
      {/* calendar component comes here */}
      <hr />
      <h2>past 5 streaks</h2>
      {/* streak component comes here */}
    </>
  );
}
