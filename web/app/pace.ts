import pages from "./course.json";

export const grading = [30, 45];
export const core = pages.filter(p => !p.optional);
export const labs = pages.filter(p => p.optional);
const hours = grading.map((minutes, i) =>
  (minutes + core.reduce((sum, p) => sum + p.minutes[i], 0)) / 60
);
export const budget = hours.join("–") + " hours";
export function duration(minutes: number[]) {
  const format = (n: number) => n < 60 ? n + " min" :
    Math.floor(n / 60) + " hr" + (n % 60 ? " " + n % 60 + " min" : "");
  return minutes[1] < 60 ? minutes.join("–") + " min" : minutes.map(format).join("–");
}
