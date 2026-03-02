import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

interface ColourPickerProps {
  theme: string;
  setTheme: React.Dispatch<React.SetStateAction<string>>;
}
export default function ColourPicker({ theme, setTheme }: ColourPickerProps) {
  return (
    <RadioGroup
      value={theme}
      onValueChange={setTheme}
      className="flex gap-1 w-full items-center justify-between"
    >
      <RadioGroupItem
        value="red"
        className=" rounded-[100%] bg-red-400 border border-transparent
                 data-[state=checked]:ring-2
                 data-[state=checked]:ring-black
                 data-[state=checked]:ring-offset-2 h-8 w-8 "
      />

      <RadioGroupItem
        value="orange"
        className=" rounded-[100%] bg-orange-300 border border-transparent
                 data-[state=checked]:ring-2
                 data-[state=checked]:ring-black
                 data-[state=checked]:ring-offset-2 h-8 w-8 "
      />

      <RadioGroupItem
        value="green"
        className=" rounded-[100%] bg-green-400 border border-transparent
                 data-[state=checked]:ring-2
                 data-[state=checked]:ring-black
                 data-[state=checked]:ring-offset-2 h-8 w-8 "
      />

      <RadioGroupItem
        value="blue"
        className=" rounded-[100%] bg-blue-400 border border-transparent
                 data-[state=checked]:ring-2
                 data-[state=checked]:ring-black
                 data-[state=checked]:ring-offset-2 h-8 w-8 "
      />

      <RadioGroupItem
        value="purple"
        className=" rounded-[100%] bg-purple-400 border border-transparent
                 data-[state=checked]:ring-2
                 data-[state=checked]:ring-black
                 data-[state=checked]:ring-offset-2 h-8 w-8 "
      />

      <RadioGroupItem
        value="pink"
        className=" rounded-[100%] bg-pink-300 border border-transparent
                 data-[state=checked]:ring-2
                 data-[state=checked]:ring-black
                 data-[state=checked]:ring-offset-2 h-8 w-8 "
      />
      <RadioGroupItem
        value="slate"
        className=" rounded-[100%] bg-slate-400 border border-transparent
                 data-[state=checked]:ring-2
                 data-[state=checked]:ring-black
                 data-[state=checked]:ring-offset-2 h-8 w-8 "
      />
      <RadioGroupItem
        value="zinc"
        className=" rounded-[100%] bg-zinc-400 border border-transparent
                 data-[state=checked]:ring-2
                 data-[state=checked]:ring-black
                 data-[state=checked]:ring-offset-2 h-8 w-8 "
      />
    </RadioGroup>
  );
}
