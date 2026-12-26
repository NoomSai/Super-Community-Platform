import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

import { HomePage } from "./HomePage";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

/** Answers /api/health with these responses in turn, and /api/communities with this many rows. */
function stubApi(health: Response[], communities = 0) {
  vi.stubGlobal(
    "fetch",
    vi.fn(async (path: string) => {
      if (path === "/api/health") return health.shift();
      if (path === "/api/communities") return Response.json(Array(communities).fill({}));
      throw new Error(`unexpected path ${path}`);
    }),
  );
}

const healthy = () => Response.json({ status: "ok", version: "test" });
const databaseDown = () => Response.json({ status: "database unavailable" }, { status: 503 });

/** The words next to Frontend, Backend and Database, once the check is done. */
async function statuses() {
  await screen.findByText(/เช็คล่าสุด/);
  return ["Frontend", "Backend", "Database"].map((part) => {
    const row = within(screen.getByText(part).closest("li")!);
    return row.getByText(/ใช้งานได้|ใช้งานไม่ได้|ยังเช็คไม่ได้/).textContent;
  });
}

test("shows that all three parts work", async () => {
  stubApi([healthy()]);

  render(<HomePage />);

  expect(await statuses()).toEqual(["ใช้งานได้", "ใช้งานได้", "ใช้งานได้"]);
  expect(screen.getByText("ยังไม่มีชุมชน")).toBeTruthy();
});

test("counts the communities in the database", async () => {
  stubApi([healthy()], 8);

  render(<HomePage />);

  expect(await screen.findByText("มี 8 ชุมชน")).toBeTruthy();
});

test("shows when only the database is down", async () => {
  stubApi([databaseDown()]);

  render(<HomePage />);

  expect(await statuses()).toEqual(["ใช้งานได้", "ใช้งานได้", "ใช้งานไม่ได้"]);
});

test("does not guess about the database when the backend is down", async () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  // What nginx answers when it cannot reach the backend
  stubApi([new Response("<h1>502 Bad Gateway</h1>", { status: 502 })]);

  render(<HomePage />);

  expect(await statuses()).toEqual(["ใช้งานได้", "ใช้งานไม่ได้", "ยังเช็คไม่ได้"]);
});

test("checks again when the visitor asks", async () => {
  stubApi([databaseDown(), healthy()]);

  render(<HomePage />);
  expect((await statuses())[2]).toBe("ใช้งานไม่ได้");
  fireEvent.click(screen.getByRole("button", { name: "เช็คอีกครั้ง" }));

  await vi.waitFor(async () => expect((await statuses())[2]).toBe("ใช้งานได้"));
});

test("switches the page between Thai, Kham Mueang and English", async () => {
  stubApi([healthy()]);

  render(<HomePage />);
  await statuses();

  fireEvent.click(screen.getByRole("button", { name: "คำเมือง" }));
  expect(screen.getByRole("button", { name: "ผ่อแหมกำ" })).toBeTruthy();

  fireEvent.click(screen.getByRole("button", { name: "EN" }));
  expect(screen.getByRole("heading", { name: "System status" })).toBeTruthy();

  fireEvent.click(screen.getByRole("button", { name: "ไทย" }));
  expect(screen.getByRole("heading", { name: "สถานะระบบ" })).toBeTruthy();
});
