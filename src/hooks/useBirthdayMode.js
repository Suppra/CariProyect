const FORCE_BIRTHDAY = false;

export default function useBirthdayMode() {
  const now = new Date();
  const month = now.getMonth() + 1;
  const day = now.getDate();
  const isBirthday = FORCE_BIRTHDAY || (month === 4 && day === 5);

  return {
    isBirthday,
    month,
    day,
  };
}
