import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

import { HomePage } from "./HomePage";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

function stubApi(response: Response) {
  const fetchStub = vi.fn().mockResolvedValue(response);
  vi.stubGlobal("fetch", fetchStub);
  return fetchStub;
}

function community(id: string, name: string, district: string) {
  return { id, slug: id, name, district, description: "", knownFor: "", theme: "", coverUrl: null };
}

test("shows every community that the API returns", async () => {
  const many = Array.from({ length: 30 }, (_, index) => community(`${index}`, `ชุมชน ${index}`, ""));
  const fetchStub = stubApi(Response.json(many));

  render(<HomePage />);

  expect(await screen.findByRole("heading", { name: "ชุมชน 29" })).toBeTruthy();
  expect(screen.getByText("ตอนนี้มี 30 ชุมชน")).toBeTruthy();
  expect(fetchStub.mock.calls[0][0]).toBe("/api/communities");
});

test("finds a community by its district", async () => {
  stubApi(Response.json([community("1", "ชุมชนหนึ่ง", "แม่ริม"), community("2", "ชุมชนสอง", "หางดง")]));

  render(<HomePage />);
  fireEvent.change(await screen.findByRole("searchbox"), { target: { value: "หางดง" } });

  expect(screen.getByRole("heading", { name: "ชุมชนสอง" })).toBeTruthy();
  expect(screen.queryByRole("heading", { name: "ชุมชนหนึ่ง" })).toBeNull();
});

test("tells the visitor when the API fails", async () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  stubApi(new Response(null, { status: 500 }));

  render(<HomePage />);

  expect((await screen.findByRole("alert")).textContent).toContain("โหลดรายชื่อชุมชนไม่สำเร็จ");
});

test("switches the page between Thai, Kham Mueang and English", async () => {
  stubApi(Response.json([]));

  render(<HomePage />);
  await screen.findByText("ยังไม่มีชุมชนในระบบ");

  fireEvent.click(screen.getByRole("button", { name: "คำเมือง" }));
  expect(screen.getByRole("heading", { name: "จองจะใด" })).toBeTruthy();

  fireEvent.click(screen.getByRole("button", { name: "EN" }));
  expect(screen.getByRole("heading", { name: "How to book" })).toBeTruthy();

  fireEvent.click(screen.getByRole("button", { name: "ไทย" }));
  expect(screen.getByRole("heading", { name: "จองยังไง" })).toBeTruthy();
});
