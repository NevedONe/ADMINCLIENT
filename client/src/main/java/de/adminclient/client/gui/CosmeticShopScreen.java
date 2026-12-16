package de.adminclient.client.gui;

import de.adminclient.AdminClient;
import net.minecraft.client.input.MouseButtonEvent;
import net.minecraft.client.gui.GuiGraphicsExtractor;
import net.minecraft.client.gui.screens.Screen;
import net.minecraft.network.chat.Component;

import java.time.LocalDate;

/**
 * In-Game-Shop. Cosmetics selbst kommen spaeter — der Shop ist schon da,
 * das Coins-System (Tagesbonus, nur durch Spielen, nie fuer echtes Geld)
 * ist jetzt schon aktiv und ehrlich. Keine kaufbaren Platzhalter-Items.
 */
public class CosmeticShopScreen extends Screen {
    private static final int RED = 0xFFe50924;
    private static final int DARK_RED = 0xFF790014;
    private static final int MUTED = 0xFF9a9a9a;
    private static final int WHITE = 0xFFF2f2f2;
    private static final int HOVER = 0x30e50924;

    private static final int PANEL_W = 360;
    private static final int PANEL_H = 170;

    private int top;
    private int left;
    private String status = "";
    private int[] backRect;
    private int[] closeRect;
    private long openTime;

    public CosmeticShopScreen() {
        super(Component.literal("ADMINCLIENT Store"));
    }

    @Override
    protected void init() {
        try {
            left = this.width / 2 - PANEL_W / 2;
            top = Math.max(16, this.height / 2 - PANEL_H / 2);
            openTime = System.currentTimeMillis();

            String today = LocalDate.now().toString();
            if (!today.equals(AdminClient.CONFIG.lastBonus)) {
                AdminClient.CONFIG.coins += 250;
                AdminClient.CONFIG.lastBonus = today;
                AdminClient.CONFIG.save();
                status = "Tagesbonus: +250 Coins!";
            }

            int barTop = top + PANEL_H - 42;
            int btnW = 110;
            backRect = new int[]{left + 16, barTop + 8, left + 16 + btnW, barTop + 30};
            closeRect = new int[]{left + PANEL_W - 16 - btnW, barTop + 8, left + PANEL_W - 16, barTop + 30};
        } catch (Throwable t) {
            AdminClient.LOGGER.error("Store init fehlgeschlagen", t);
        }
    }

    private boolean in(int[] r, double mx, double my) {
        return mx >= r[0] && mx < r[2] && my >= r[1] && my < r[3];
    }

    @Override
    public boolean shouldCloseOnEsc() {
        // Vanilla-ESC-Pfad: schliesst den Screen immer, egal was sonst passiert
        return true;
    }

    @Override
    public boolean keyPressed(net.minecraft.client.input.KeyEvent event) {
        if (event.isEscape()) {
            try {
                onClose();
            } catch (Throwable t) {
                AdminClient.LOGGER.warn("Schliessen fehlgeschlagen", t);
                if (this.minecraft != null) this.minecraft.setScreenAndShow(null);
            }
            return true;
        }
        return super.keyPressed(event);
    }

    @Override
    public boolean mouseClicked(MouseButtonEvent event, boolean doubled) {
        try {
            double mx = event.x();
            double my = event.y();
            if (in(backRect, mx, my)) {
                if (this.minecraft != null) {
                    this.minecraft.setScreenAndShow(new AdminScreen());
                }
                return true;
            }
            if (in(closeRect, mx, my)) {
                onClose();
                return true;
            }
        } catch (Throwable t) {
            AdminClient.LOGGER.error("Store click fehlgeschlagen", t);
            return true;
        }
        return super.mouseClicked(event, doubled);
    }

    @Override
    public void onClose() {
        AdminClient.CONFIG.save();
        super.onClose();
    }

    @Override
    public void extractRenderState(GuiGraphicsExtractor g, int mouseX, int mouseY, float delta) {
        try {
            super.extractRenderState(g, mouseX, mouseY, delta);
            drawUi(g, mouseX, mouseY, delta);
        } catch (Throwable t) {
            AdminClient.LOGGER.error("Store render fehlgeschlagen", t);
            drawFallback(g);
        }
    }

    /** Notfall-Darstellung mit Vanilla-Schrift — der Shop darf NIE das Spiel crashen. */
    private void drawFallback(GuiGraphicsExtractor g) {
        try {
            g.fill(0, 0, this.width, this.height, 0x48080808);
            g.centeredText(this.font, Component.literal("STORE \u00b7 ADMINCLIENT"), this.width / 2, this.height / 2 - 20, 0xFFe50924);
            g.centeredText(this.font, Component.literal("Tagesbonus: +250 Coins pro Tag \u2014 Cosmetics kommen bald!"), this.width / 2, this.height / 2, 0xFFF2f2f2);
            g.centeredText(this.font, Component.literal("ESC \u00b7 Zur\u00fcck zum Men\u00fc"), this.width / 2, this.height / 2 + 20, 0xFF9a9a9a);
        } catch (Throwable ignored) {
            // selbst der Fallback darf nie crashen
        }
    }

    private void drawUi(GuiGraphicsExtractor g, int mouseX, int mouseY, float delta) {
        int right = left + PANEL_W;
        int bottom = top + PANEL_H;
        int cx = this.width / 2;

        // Oeffnungs-Animation (sanftes Einschieben wie im Hub)
        float e = UiFx.easeOut((System.currentTimeMillis() - openTime) / 380f);
        int oy = -Math.round((1f - e) * 26f);
        int l = left, t = top + oy, r = right, b = bottom + oy;
        backRect = shift(backRect, oy);
        closeRect = shift(closeRect, oy);

        UiFx.shadow(g, l, t, r, b, 12);
        UiFx.vGradient(g, l, t, r, b, 0xB4160e11, 0xA80a0509);
        UiFx.rrectBorder(g, l, t, r, b, 12, 0x30ffffff);
        g.fill(l + 16, t, r - 16, t + 2, RED);
        g.fill(l + 26, t + 2, r - 26, t + 3, 0x60e50924);

        g.centeredText(this.font, UiText.c("ADMINCLIENT"), cx, t + 7, RED);
        g.centeredText(this.font, UiText.c("STORE \u00b7 PLAY DIFFERENT."), cx, t + 21, MUTED);

        String coins = AdminClient.CONFIG.coins + " Coins";
        int coinsW = UiText.width(this.font, coins);
        g.fill(r - 12 - coinsW - 10, t + 7, r - 8 - coinsW, t + 11, RED);
        g.text(this.font, UiText.c(coins), r - 8 - coinsW, t + 6, WHITE, true);

        // Cape-Symbol (gezeichnet, kein Bild noetig)
        int capeX = cx - 9;
        int capeY = t + 44;
        g.fill(capeX, capeY, capeX + 18, capeY + 2, RED);
        g.fill(capeX, capeY + 2, capeX + 18, capeY + 22, 0xFF1c1216);
        g.fill(capeX, capeY + 2, capeX + 2, capeY + 22, DARK_RED);
        g.fill(capeX + 16, capeY + 2, capeX + 18, capeY + 22, DARK_RED);
        g.fill(capeX + 7, capeY + 8, capeX + 11, capeY + 16, RED);

        g.centeredText(this.font, UiText.c("Cosmetics kommen bald!"), cx, t + 74, WHITE);
        g.centeredText(this.font, UiText.c("Der Shop ist schon da \u2014 Capes, Wings, Auren & Co. folgen."), cx, t + 88, MUTED);
        g.centeredText(this.font, UiText.c("Sammel jetzt Coins mit dem Tagesbonus (+250 pro Tag,"), cx, t + 104, MUTED);
        g.centeredText(this.font, UiText.c("nur durch Spielen \u2014 Coins kosten nie echtes Geld)."), cx, t + 114, MUTED);

        if (!status.isBlank()) {
            g.centeredText(this.font, UiText.c(status), cx, t + 130, RED);
        }

        drawTextButton(g, backRect, "ZUR\u00dcCK", in(backRect, mouseX, mouseY));
        drawTextButton(g, closeRect, "SCHLIESSEN", in(closeRect, mouseX, mouseY));
    }

    private int[] shift(int[] r, int dy) {
        return new int[]{r[0], r[1] + dy, r[2], r[3] + dy};
    }

    private void drawTextButton(GuiGraphicsExtractor g, int[] r, String label, boolean hover) {
        g.fill(r[0], r[1], r[2], r[3], hover ? HOVER : 0xC0111114);
        g.fill(r[0], r[1], r[2], r[1] + 1, hover ? RED : 0xFF2a2a2e);
        g.fill(r[0], r[3] - 1, r[2], r[3], hover ? RED : 0xFF2a2a2e);
        g.centeredText(this.font, UiText.c(label), (r[0] + r[2]) / 2, r[1] + 7, hover ? WHITE : MUTED);
    }
}
