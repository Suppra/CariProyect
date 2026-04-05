import Home from "./pages/Home";
import useBirthdayMode from "./hooks/useBirthdayMode";
import BirthdayExperience from "./pages/BirthdayExperience";

export default function App() {
  const { isBirthday } = useBirthdayMode();

  return isBirthday ? <BirthdayExperience /> : <Home />;
}
