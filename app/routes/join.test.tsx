import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import Join from "./join";

describe("join route", () => {
  beforeEach(() => {
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  it("shows the WhatsApp group invitation link after successful submission", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: vi.fn().mockResolvedValue({
          success: true,
          submission: { id: "submission-1", invitationStatus: "invited" },
          whatsappInvite: {
            groupInviteUrl: "https://chat.whatsapp.com/vfc-group",
            messageTemplate: "Hi {{name}}, join {{group_link}}",
          },
        }),
      }),
    );

    render(<Join />);

    await userEvent.type(screen.getByLabelText(/nama/i), "Immediate Invite");
    await userEvent.type(screen.getByLabelText(/kota/i), "Jogja");
    await userEvent.type(screen.getByLabelText(/apa kegiatanmu/i), "Developer");
    await userEvent.type(screen.getByLabelText(/nomor whatsapp/i), "0812-3456-789");
    await userEvent.selectOptions(screen.getByLabelText(/dari mana kamu tahu VFC/i), "instagram");
    await userEvent.click(screen.getByRole("button", { name: /kirim pendaftaran/i }));

    const inviteLink = await screen.findByRole("link", { name: /gabung grup whatsapp/i });
    expect(inviteLink).toHaveAttribute("href", "https://chat.whatsapp.com/vfc-group");
    expect(screen.getByText(/ini undanganmu/i)).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveFocus();
    expect(screen.queryByText(/antrean/i)).not.toBeInTheDocument();
  });

  it("shows a fallback when the invite URL is missing", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: vi.fn().mockResolvedValue({
          success: true,
          submission: { id: "submission-1", invitationStatus: "invited" },
          whatsappInvite: {
            groupInviteUrl: "",
            messageTemplate: "Hi {{name}}, join {{group_link}}",
          },
        }),
      }),
    );

    render(<Join />);

    await userEvent.type(screen.getByLabelText(/nama/i), "Missing Link");
    await userEvent.type(screen.getByLabelText(/kota/i), "Jogja");
    await userEvent.type(screen.getByLabelText(/nomor whatsapp/i), "0812-3456-789");
    await userEvent.selectOptions(screen.getByLabelText(/dari mana kamu tahu VFC/i), "bancakan");
    expect(screen.queryByLabelText(/apa kegiatanmu/i)).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /kirim pendaftaran/i }));

    expect(await screen.findByText(/kami sudah menerima datamu/i)).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveFocus();
    expect(screen.queryByRole("link", { name: /gabung grup whatsapp/i })).not.toBeInTheDocument();
  });
});
