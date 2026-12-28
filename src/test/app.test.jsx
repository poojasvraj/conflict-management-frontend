import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";
import App from "../App";
import RecordForm from "../pages/RecordForm";

describe("application entry routes", () => {
  it("shows the login screen for a signed-out visitor at /login", () => {
    localStorage.clear();
    render(
      <MemoryRouter initialEntries={["/login"]}>
        <AuthProvider><App /></AuthProvider>
      </MemoryRouter>
    );
    expect(screen.getByRole("heading", { name: /welcome back/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
  });

  it("only offers record statuses the backend accepts", () => {
    render(<MemoryRouter><RecordForm /></MemoryRouter>);
    const options = screen.getAllByRole("option").map((option) => option.value);
    expect(options).toEqual(["PENDING", "APPROVED", "REJECTED"]);
  });
});
