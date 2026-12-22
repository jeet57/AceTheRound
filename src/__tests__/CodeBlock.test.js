import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CodeBlock from "../CodeBlock";

test("renders code with language label", () => {
  render(<CodeBlock code="console.log('hi');" language="js" />);
  expect(screen.getByText("console.log('hi');")).toBeInTheDocument();
  expect(screen.getByText("js")).toBeInTheDocument();
});

test("defaults to js language", () => {
  render(<CodeBlock code="x" />);
  expect(screen.getByText("js")).toBeInTheDocument();
});

test("copies code to the clipboard and shows confirmation", async () => {
  const user = userEvent.setup();
  const writeText = jest.fn().mockResolvedValue();
  Object.defineProperty(navigator, "clipboard", {
    value: { writeText },
    configurable: true,
  });

  render(<CodeBlock code="const a = 1;" />);
  await user.click(screen.getByRole("button", { name: /copy code/i }));

  expect(writeText).toHaveBeenCalledWith("const a = 1;");
  await screen.findByText("Copied!");
});

test("copy failure does not crash the component", async () => {
  const user = userEvent.setup();
  Object.defineProperty(navigator, "clipboard", {
    value: { writeText: jest.fn().mockRejectedValue(new Error("denied")) },
    configurable: true,
  });
  jest.spyOn(console, "error").mockImplementation(() => {});

  render(<CodeBlock code="x" />);
  await user.click(screen.getByRole("button", { name: /copy code/i }));
  expect(screen.getByText("x")).toBeInTheDocument();
  console.error.mockRestore();
});
