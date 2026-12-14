import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

beforeEach(() => window.history.replaceState({}, "", "/"));

test("denying location still permits address search, keyboard navigation and room selection", async () => {
  const clearWatch = jest.fn();
  Object.defineProperty(navigator, "geolocation", { configurable: true, value: {
    watchPosition: (success, failure) => { failure(); return 0; }, clearWatch
  } });
  render(<App />);
  userEvent.click(screen.getByRole("button", { name: /use my location/i }));
  expect(screen.getByRole("status")).toHaveTextContent(/location unavailable/i);
  expect(clearWatch).toHaveBeenCalledWith(0);
  const search = screen.getByRole("searchbox");
  userEvent.type(search, "123 health");
  userEvent.tab();
  expect(screen.getByRole("link", { name: /vadodara general/i })).toHaveFocus();
  userEvent.keyboard("{enter}");
  await screen.findByRole("heading", { name: /vadodara general/i });
  userEvent.selectOptions(screen.getByLabelText("Find a room"), "Radiology");
  expect(screen.getByRole("status")).toHaveTextContent("Radiology is highlighted");
  expect(document.querySelector('path[stroke="#a43a0e"]')).toBeInTheDocument();
});

test("handles unmatched addresses and facilities without a plan", async () => {
  render(<App />);
  const input = screen.getByRole("searchbox");
  userEvent.type(input, "missing address");
  expect(screen.getByRole("status")).toHaveTextContent("No hospitals match");
  userEvent.clear(input);
  userEvent.type(input, "New Sama Road");
  userEvent.click(screen.getByRole("link", { name: /sunshine/i }));
  expect(await screen.findByText(/ground floor plan unavailable/i)).toBeInTheDocument();
});

test("displays the accuracy of a location fix and releases its watch", () => {
  let report;
  const clearWatch = jest.fn();
  Object.defineProperty(navigator, "geolocation", { configurable: true, value: {
    watchPosition: cb => { report = cb; return 0; }, clearWatch
  } });
  render(<App />);
  userEvent.click(screen.getByRole("button", { name: /use my location/i }));
  act(() => report({ coords: { latitude: 22.3, longitude: 73.18, accuracy: 35 } }));
  expect(screen.getByRole("status")).toHaveTextContent("±35 m");
  userEvent.click(screen.getByRole("button", { name: /stop locating/i }));
  expect(clearWatch).toHaveBeenCalledWith(0);
});
