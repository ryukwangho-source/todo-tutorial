import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { ThemeProvider } from "@/components/theme-provider";

function renderWithTheme(children: React.ReactNode = <div>content</div>) {
  return render(
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      {children}
    </ThemeProvider>
  );
}

describe("ThemeProvider 'd' 단축키", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.className = "";
    // next-themes가 시스템 테마 감지를 위해 내부적으로 참조한다.
    window.matchMedia = vi.fn().mockReturnValue({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
    });
  });

  it("'d' 키를 누르면 다크모드로 토글한다", async () => {
    renderWithTheme();
    await waitFor(() => expect(document.documentElement).toHaveClass("light"));

    fireEvent.keyDown(window, { key: "d" });

    await waitFor(() => expect(document.documentElement).toHaveClass("dark"));
  });

  it("input에 포커스가 있는 상태에서는 'd' 키를 무시한다", async () => {
    renderWithTheme(<input aria-label="입력" />);
    await waitFor(() => expect(document.documentElement).toHaveClass("light"));

    fireEvent.keyDown(screen.getByLabelText("입력"), { key: "d" });

    expect(document.documentElement).toHaveClass("light");
    expect(document.documentElement).not.toHaveClass("dark");
  });

  it("Ctrl/Meta/Alt와 조합된 'd' 키는 무시한다", async () => {
    renderWithTheme();
    await waitFor(() => expect(document.documentElement).toHaveClass("light"));

    fireEvent.keyDown(window, { key: "d", ctrlKey: true });
    fireEvent.keyDown(window, { key: "d", metaKey: true });
    fireEvent.keyDown(window, { key: "d", altKey: true });

    expect(document.documentElement).toHaveClass("light");
  });

  it("키를 계속 눌러 발생하는 반복 입력(repeat)은 무시한다", async () => {
    renderWithTheme();
    await waitFor(() => expect(document.documentElement).toHaveClass("light"));

    fireEvent.keyDown(window, { key: "d", repeat: true });

    expect(document.documentElement).toHaveClass("light");
  });
});
