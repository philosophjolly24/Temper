import { FaXmark } from "react-icons/fa6";
import { FaCheck } from "react-icons/fa6";

export type themes =
  | "blue"
  | "green"
  | "red"
  | "orange"
  | "purple"
  | "pink"
  | "slate"
  | "zinc";

interface RoutineCardProps {
  // name
  name: string;
  // streak history date
  dates: boolean[];
  // theme colour
  theme: themes;
  // on click function
  onClick: () => void;
}

const themeStyles = {
  blue: {
    container: "bg-blue-300",
    text: "text-blue-600",
    textShadow: "text-shadow-blue-500",
    dropShadow: "drop-shadow-blue-500",
  },
  green: {
    container: "bg-[#c7e59b]",
    text: "text-green-700",
    textShadow: "text-green-600",
    dropShadow: "drop-green-500",
  },
  red: {
    container: "bg-red-300",
    text: "text-red-500",
    textShadow: "text-shadow-red-500",
    dropShadow: "drop-shadow-red-500",
  },
  orange: {
    container: "bg-orange-200",
    text: "text-orange-500",
    textShadow: "text-shadow-orange-500",
    dropShadow: "drop-shadow-orange-500",
  },
  purple: {
    container: "bg-purple-300",
    text: "text-purple-600",
    textShadow: "text-shadow-purple-500",
    dropShadow: "drop-shadow-purple-600",
  },
  pink: {
    container: "bg-pink-400/75",
    text: "text-pink-800",
    textShadow: "text-shadow-pink-500",
    dropShadow: "drop-shadow-pink-600",
  },
  slate: {
    container: "bg-slate-400",
    text: "text-slate-700",
    textShadow: "text-shadow-slate-500",
    dropShadow: "drop-shadow-slate-600",
  },
  zinc: {
    container: "bg-zinc-400",
    text: "text-zinc-700",
    textShadow: "text-shadow-zinc-500",
    dropShadow: "drop-shadow-zinc-600",
  },
};

export default function RoutineCard({
  name,
  dates,
  theme,
  onClick,
}: RoutineCardProps) {
  return (
    <>
      <div onClick={onClick}>
        <div
          className={`flex flex-row items-center justify-between w-full h-20  ${themeStyles[theme].container} rounded-sm`}
        >
          <h3
            className={`ml-3 w-30 ${themeStyles[theme].text} text-lg font-semibold tracking-wider uppercase ${themeStyles[theme].textShadow} text-shadow-2xs/15 truncate`}
          >
            {name}
          </h3>
          <div
            className={`grow  flex items-center justify-evenly gap-3  text-red`}
          >
            {dates.map((date, i) => {
              return (
                <p
                  className={`w-6 h-6 flex items-center justify-center ${themeStyles[theme].text} `}
                  key={i + 1}
                >
                  {date === true ? (
                    <FaCheck
                      className={`${themeStyles[theme].dropShadow} drop-shadow-md/30 `}
                    />
                  ) : (
                    <FaXmark />
                  )}
                </p>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
