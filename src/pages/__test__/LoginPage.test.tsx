import { describe, it, expect, vi, beforeEach} from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import LoginPage from "../LoginPage";
import { useAuth } from "../../context/AuthContext";

vi.mock("../../context/AuthContext", () => ({
  useAuth: vi.fn(),
}));

vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

vi.mock("../../components/ThemeToggle", () => ({
  default: () => <div data-testid="theme-toggle" />,
}));

vi.mock("../../components/LanguageToggle", () => ({
  default: () => <div data-testid="language-toggle" />,
}));

describe("LoginPage", () => {
  const mockLogin = vi.fn();

  beforeEach(() => {
    (useAuth as jest.Mock).mockReturnValue({ login: mockLogin });
  });

  it("renders phone input and submit button initially", () => {
    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    );

    expect(screen.getByText("login.title")).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText("login.mobilePlaceholder")
    ).toBeInTheDocument();
    expect(screen.getByText("login.sendOtp")).toBeInTheDocument();
  });

  it("shows error when invalid phone number is entered", () => {
    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    );

    const input = screen.getByPlaceholderText("login.mobilePlaceholder");
    const button = screen.getByText("login.sendOtp");

    fireEvent.change(input, { target: { value: "123" } });
    fireEvent.click(button);

    expect(
      screen.getByText("Please enter a valid 10-digit phone number")
    ).toBeInTheDocument();
  });

  it("goes to OTP step when valid phone number entered", () => {
    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    );

    const input = screen.getByPlaceholderText("login.mobilePlaceholder");
    const button = screen.getByText("login.sendOtp");

    fireEvent.change(input, { target: { value: "9876543210" } });
    fireEvent.click(button);

    expect(
      screen.getByPlaceholderText("login.otpPlaceholder")
    ).toBeInTheDocument();
  });

  it("submits OTP and calls login", async () => {
    mockLogin.mockResolvedValueOnce({});
    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    );

    const input = screen.getByPlaceholderText("login.mobilePlaceholder");
    const button = screen.getByText("login.sendOtp");
    fireEvent.change(input, { target: { value: "9876543210" } });
    fireEvent.click(button);

    const otpInput = screen.getByPlaceholderText("login.otpPlaceholder");
    fireEvent.change(otpInput, { target: { value: "123456" } });

    const verifyButton = screen.getByText("Verify OTP");
    fireEvent.click(verifyButton);

    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledWith("9876543210", "123456");
    });
  });
});
