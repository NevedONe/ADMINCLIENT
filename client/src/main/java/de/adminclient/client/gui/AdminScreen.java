package de.adminclient.client.gui;

import de.adminclient.AdminClient;
import de.adminclient.client.compat.PlatformCompat;
import net.minecraft.client.Minecraft;
import net.minecraft.client.input.MouseButtonEvent;
import net.minecraft.client.gui.GuiGraphicsExtractor;
import net.minecraft.client.gui.screens.Screen;
import net.minecraft.network.chat.Component;

import java.util.ArrayList;
import java.util.List;

public class AdminScreen extends Screen {
    private static final int RED = 0xFFe50924;
    private static final int DARK_RED = 0xFF790014;
    private static final int TINT = 0x48080808;
    private static final int MUTED = 0xFFc9c9c9;
    private static final int WHITE = 0xFFF2f2f2;
    private static final int ICON = 0xFFd8d8d8;

    private static final int ICON_SIZE = 46;
    private static final int PANEL_W = 330;
    private static final int PANEL_H = 216;

    private enum IconId { MODS, OPTIONEN, STORE, SCHLIESSEN }

    private record IconBtn(IconId id, int x, int y, String label) {}

    private final List<IconBtn> iconButtons = new ArrayList<>();
    private long openTime;

    public AdminScreen() {
        super(Component.literal("ADMINCLIENT"));
    }

    @Override
    protected void init() {
        try {
            iconButtons.clear();
            openTime = System.currentTimeMillis();
            int gap = 18;
            int rowW = 4 * ICON_SIZE + 3 * gap;
            int ix = this.width / 2 - rowW / 2;
            int iy = this.height / 2 + 18;
            String[] labels = {"MODS", "OPTIONEN", "STORE", "SCHLIESSEN"};
            IconId[] ids = {IconId.MODS, IconId.OPTIONEN, IconId.STORE, IconId.SCHLIESSEN};
            for (int i = 0; i < 4; i++) {
                iconButtons.add(new IconBtn(ids[i], ix + i * (ICON_SIZE + gap), iy, labels[i]));
            }
        } catch (Throwable t) {
            AdminClient.LOGGER.error("AdminScreen init fehlgeschlagen", t);
        }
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
            double mouseX = event.x();
            double mouseY = event.y();
            for (IconBtn ib : iconButtons) {
                if (mouseX >= ib.x() && mouseX < ib.x() + ICON_SIZE && mouseY >= ib.y() && mouseY < ib.y() + ICON_SIZE) {
                    onIconClick(ib.id());
                    return true;
                }
            }
        } catch (Throwable t) {
            AdminClient.LOGGER.error("AdminScreen click fehlgeschlagen", t);
            return true;
        }
        return super.mouseClicked(event, doubled);
    }

    private void onIconClick(IconId id) {
        switch (id) {
            case MODS -> {
                if (this.minecraft != null) {
                    this.minecraft.setScreenAndShow(new ModsListScreen());
                }
            }
            case OPTIONEN -> {
                if (this.minecraft != null) {
                    this.minecraft.setScreenAndShow(PlatformCompat.optionsScreen(this, this.minecraft));
                }
            }
            case STORE -> {
                if (this.minecraft != null) {
                    this.minecraft.setScreenAndShow(new CosmeticShopScreen());
                }
            }
            case SCHLIESSEN -> onClose();
        }
    }

    static void applyFullbright(Minecraft client, boolean on) {
        if (client == null || client.options == null) {
            return;
        }
        client.options.gamma().set(on ? 16.0 : 1.0);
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
            AdminClient.LOGGER.error("AdminScreen render fehlgeschlagen", t);
            drawFallback(g);
        }
    }

    /** Notfall-Darstellung mit Vanilla-Schrift, falls das UI selbst krankt. */
    private void drawFallback(GuiGraphicsExtractor g) {
        try {
            g.fill(0, 0, this.width, this.height, 0x48080808);
            g.centeredText(this.font, Component.literal("ADMINCLIENT"), this.width / 2, this.height / 2 - 20, 0xFFe50924);
            g.centeredText(this.font, Component.literal("PLAY DIFFERENT."), this.width / 2, this.height / 2 - 6, 0xFFF2f2f2);
            g.centeredText(this.font, Component.literal("ESC \u00b7 Men\u00fc schliessen"), this.width / 2, this.height / 2 + 10, 0xFF9a9a9a);
        } catch (Throwable ignored) {
            // selbst der Fallback darf nie crashen
        }
    }

    private void drawUi(GuiGraphicsExtractor g, int mouseX, int mouseY, float delta) {
        // oeffnungs-Animation: Panel gleitet sanft nach oben
        float e = UiFx.easeOut((System.currentTimeMillis() - openTime) / 380f);
        int slide = Math.round((1f - e) * 26f);

        g.fill(0, 0, this.width, this.height, TINT);

        int px = this.width / 2 - PANEL_W / 2;
        int py = this.height / 2 - PANEL_H / 2 - 6 - slide;
        int pr = px + PANEL_W;
        int pb = py + PANEL_H;

        // Schatten + Glas-Panel mit Verlauf (durchsichtig, roetlich)
        UiFx.shadow(g, px, py, pr, pb, 12);
        UiFx.vGradient(g, px, py, pr, pb, 0xB4150d10, 0xA80a0509);
        UiFx.rrectBorder(g, px, py, pr, pb, 12, 0x30ffffff);
        // rote Glow-Kante oben
        g.fill(px + 14, py, pr - 14, py + 2, RED);
        g.fill(px + 24, py + 2, pr - 24, py + 3, 0x60e50924);

        int cx = this.width / 2;

        // Titel + Chip
        g.centeredText(this.font, UiText.c("ADMINCLIENT"), cx, py + 16, RED);
        g.centeredText(this.font, UiText.c("PLAY DIFFERENT."), cx, py + 30, WHITE);
        int chipW = UiText.width(this.font, "MOD-MEN\u00dc") + 22;
        int chipY = py + 44;
        UiFx.rrect(g, cx - chipW / 2, chipY, cx + chipW / 2, chipY + 15, 7, 0x30e50924);
        g.centeredText(this.font, UiText.c("MOD-MEN\u00dc"), cx, chipY + 4, WHITE);

        // Icon-Tiles: Glas mit Verlauf, Hover hebt an + rot glueht
        for (IconBtn ib : iconButtons) {
            boolean hover = mouseX >= ib.x() && mouseX < ib.x() + ICON_SIZE
                    && mouseY >= ib.y() && mouseY < ib.y() + ICON_SIZE;
            int ty = ib.y() - (hover ? 3 : 0) + slide;
            int tx = ib.x();
            int tb = ty + ICON_SIZE;

            if (hover) {
                // roter Glowschimmer unter dem Tile
                UiFx.rrect(g, tx - 2, ty - 2, tx + ICON_SIZE + 2, tb + 2, 12, 0x40e50924);
            }
            UiFx.shadow(g, tx, ty, tx + ICON_SIZE, tb, 9);
            UiFx.vGradient(g, tx, ty, tx + ICON_SIZE, tb,
                    hover ? 0xC02a1418 : 0xC0171214, hover ? 0xC0120507 : 0xC00c0709);
            UiFx.rrectBorder(g, tx, ty, tx + ICON_SIZE, tb, 9, hover ? RED : 0x38ffffff);
            g.fill(tx + 8, ty, tx + ICON_SIZE - 8, ty + 1, hover ? RED : 0x30ffffff);

            UiFx.icon(g, iconName(ib.id()), tx + (ICON_SIZE - 16) / 2, ty + (ICON_SIZE - 16) / 2 - 2, 16);
            g.centeredText(this.font, UiText.c(ib.label()), tx + ICON_SIZE / 2, tb + 4, hover ? WHITE : MUTED);
        }
    }

    private String iconName(IconId id) {
        return switch (id) {
            case MODS -> "mods";
            case OPTIONEN -> "optionen";
            case STORE -> "store";
            case SCHLIESSEN -> "schliessen";
        };
    }
}
