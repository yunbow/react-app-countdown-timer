export const formatTime = (time: number): string => {
  return time < 10 ? `0${time}` : time.toString();
};

export const formatTotalTime = (totalSeconds: number): { minutes: string; seconds: string } => {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  
  return {
    minutes: formatTime(minutes),
    seconds: formatTime(seconds),
  };
};