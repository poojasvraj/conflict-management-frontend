import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";
import App from "../App";

describe("application entry routes", () => {
  it("shows the login screen for a signed-out visitor at /login", () => {
    localStorage.clear();
    render(
      <MemoryRouter initialEntries={["/login"]}>
        <AuthProvider><App /></AuthProvider>
      </MemoryRouter>
    );
    expect(screen.getByRole("heading", { name: /welcome back/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/username/i)).toBeInTheDocument();
  });
});
