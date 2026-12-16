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
    private static final int TINT = 0x60080808;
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
    }

    @Override
    public boolean mouseClicked(MouseButtonEvent event, boolean doubled) {
        double mouseX = event.x();
        double mouseY = event.y();
        for (IconBtn ib : iconButtons) {
            if (mouseX >= ib.x() && mouseX < ib.x() + ICON_SIZE && mouseY >= ib.y() && mouseY < ib.y() + ICON_SIZE) {
                onIconClick(ib.id());
                return true;
            }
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
        super.extractRenderState(g, mouseX, mouseY, delta);

        // oeffnungs-Animation: Panel gleitet sanft nach oben
        float e = UiFx.easeOut((System.currentTimeMillis() - openTime) / 380f);
        int slide = Math.round((1f - e) * 26f);

        g.fill(0, 0, this.width, this.height, TINT);

        int px = this.width / 2 - PANEL_W / 2;
        int py = this.height / 2 - PANEL_H / 2 - 6 - slide;
        int pr = px + PANEL_W;
        int pb = py + PANEL_H;

        // Schatten + Glas-Panel mit Verlauf
        UiFx.shadow(g, px, py, pr, pb, 12);
        UiFx.vGradient(g, px, py, pr, pb, 0xF2150d10, 0xE80a0509);
        UiFx.rrectBorder(g, px, py, pr, pb, 12, 0x30ffffff);
        // rote Glow-Kante oben
        g.fill(px + 14, py, pr - 14, py + 2, RED);
        g.fill(px + 24, py + 2, pr - 24, py + 3, 0x60e50924);

        int cx = this.width / 2;

        // Titel + Chip
        g.centeredText(this.font, "ADMINCLIENT", cx, py + 16, RED);
        g.centeredText(this.font, "PLAY DIFFERENT.", cx, py + 30, WHITE);
        int chipW = this.font.width("MOD-MEN\u00dc") + 22;
        int chipY = py + 44;
        UiFx.rrect(g, cx - chipW / 2, chipY, cx + chipW / 2, chipY + 15, 7, 0x30e50924);
        g.centeredText(this.font, "MOD-MEN\u00dc", cx, chipY + 4, WHITE);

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
                    hover ? 0xF02a1418 : 0xF0171214, hover ? 0xF0120507 : 0xF00c0709);
            UiFx.rrectBorder(g, tx, ty, tx + ICON_SIZE, tb, 9, hover ? RED : 0x38ffffff);
            g.fill(tx + 8, ty, tx + ICON_SIZE - 8, ty + 1, hover ? RED : 0x30ffffff);

            drawIcon(g, ib.id(), tx + (ICON_SIZE - 18) / 2, ty + (ICON_SIZE - 18) / 2 - 2, hover ? RED : ICON);
            g.centeredText(this.font, ib.label(), tx + ICON_SIZE / 2, tb + 4, hover ? WHITE : MUTED);
        }
    }

    private void drawIcon(GuiGraphicsExtractor g, IconId id, int x, int y, int color) {
        switch (id) {
            case MODS -> {
                // Wuerfel
                g.fill(x, y + 3, x + 12, y + 6, color);
                g.fill(x + 2, y + 6, x + 10, y + 13, color);
                g.fill(x + 3, y + 7, x + 9, y + 12, 0xFF0c0709);
                g.fill(x + 5, y + 8, x + 7, y + 11, color);
                g.fill(x + 4, y, x + 8, y + 3, color);
            }
            case OPTIONEN -> {
                // Zahnrad
                g.fill(x + 4, y, x + 8, y + 14, color);
                g.fill(x, y + 4, x + 12, y + 8, color);
                g.fill(x + 3, y + 3, x + 9, y + 9, color);
                g.fill(x + 5, y + 5, x + 7, y + 7, 0xFF0c0709);
            }
            case STORE -> {
                // Warenkorb
                g.fill(x + 1, y + 3, x + 11, y + 5, color);
                g.fill(x + 2, y + 5, x + 10, y + 10, color);
                g.fill(x + 3, y + 10, x + 5, y + 13, color);
                g.fill(x + 8, y + 10, x + 10, y + 13, color);
                g.fill(x + 3, y, x + 5, y + 2, color);
                g.fill(x + 8, y, x + 10, y + 2, color);
            }
            case SCHLIESSEN -> {
                // X
                g.fill(x + 1, y, x + 4, y + 3, color);
                g.fill(x + 8, y, x + 11, y + 3, color);
                g.fill(x + 4, y + 3, x + 8, y + 7, color);
                g.fill(x + 1, y + 9, x + 4, y + 12, color);
                g.fill(x + 8, y + 9, x + 11, y + 12, color);
                g.fill(x + 4, y + 7, x + 8, y + 9, color);
            }
        }
    }
}
