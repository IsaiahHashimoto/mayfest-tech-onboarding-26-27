import { render, screen } from "@testing-library/react-native";
import Detail from "../app/event/[id]";
import shows from "../schedule.json";

let mockId = "";
jest.mock("expo-router", () => ({
  useLocalSearchParams: () => ({ id: mockId }),
}));

test("the detail screen displays the chosen artist, stage and time", async () => {
  const show = shows[1];
  mockId = show.id;
  await render(<Detail />);
  expect(screen.getByRole("header", { name: show.artist })).toBeOnTheScreen();
  expect(screen.getByText(`${show.stage} · ${show.time}`)).toBeOnTheScreen();
});

test("an invalid link shows a fallback without another artist’s details", async () => {
  mockId = "missing/id";
  await render(<Detail />);
  expect(screen.getByText("Set unavailable")).toBeOnTheScreen();
  expect(screen.queryByText(/ · /)).toBeNull();
});
