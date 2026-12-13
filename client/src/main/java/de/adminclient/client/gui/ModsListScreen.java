package de.adminclient.client.gui;

import de.adminclient.AdminClient;
import net.minecraft.client.Minecraft;
import net.minecraft.client.input.MouseButtonEvent;
import net.minecraft.client.gui.GuiGraphicsExtractor;
import net.minecraft.client.gui.screens.Screen;
import net.minecraft.network.chat.Component;

import java.util.ArrayList;
import java.util.List;
import java.util.function.BooleanSupplier;
import java.util.function.Consumer;

public class ModsListScreen extends Screen {
    private static final int RED = 0xFFe50924;
    private static final int DARK_RED = 0xFF790014;
    private static final int PANEL = 0xE50a0a0a;
    private static final int PANEL_EDGE = 0xCC14060a;
    private static final int HOVER = 0x28e50924;
    private static final int MUTED = 0xFF9a9a9a;
    private static final int WHITE = 0xFFF2f2f2;
    private static final int SWITCH_OFF = 0xFF232327;
    private static final int KNOB = 0xFFEAEAEA;

    private static final int PANEL_W = 470;
    private static final int SIDEBAR_W = 128;
    private static final int HEADER_H = 40;
    private static final int BAR_H = 44;
    private static final int ROW_H = 28;
    private static final int SWITCH_W = 32;
    private static final int SWITCH_H = 12;

    private record Module(String name, String desc, String cat, BooleanSupplier get, Consumer<Boolean> set) {}

    private record ToggleRow(int x, int y, Module m) {}

    private static final List<String> CATS = List.of("ALLE", "HUD", "WELT", "SONSTIGES");

    private static final List<Module> MODULES = List.of(
            new Module("FPS", "Zeigt deine FPS oben links", "HUD", () -> AdminClient.CONFIG.fpsCounter, v -> AdminClient.CONFIG.fpsCounter = v),
            new Module("Koordinaten", "XYZ-Position im HUD", "HUD", () -> AdminClient.CONFIG.coordinates, v -> AdminClient.CONFIG.coordinates = v),
            new Module("Server-Info", "Server oder Einzelspieler", "HUD", () -> AdminClient.CONFIG.serverInfo, v -> AdminClient.CONFIG.serverInfo = v),
            new Module("Session-Zeit", "Spielzeit der Sitzung", "HUD", () -> AdminClient.CONFIG.sessionTime, v -> AdminClient.CONFIG.sessionTime = v),
            new Module("Blickrichtung", "Himmelsrichtung im HUD", "WELT", () -> AdminClient.CONFIG.direction, v -> AdminClient.CONFIG.direction = v),
            new Module("Biom", "Aktives Biom im HUD", "WELT", () -> AdminClient.CONFIG.biome, v -> AdminClient.CONFIG.biome = v),
            new Module("Fullbright", "Maximale Helligkeit", "SONSTIGES", () -> AdminClient.CONFIG.fullbright, v -> {
                AdminClient.CONFIG.fullbright = v;
                AdminScreen.applyFullbright(Minecraft.getInstance(), v);
            })
    );

    private int cat = 0;
    private int top;
    private int left;
    private int contentTop;
    private int contentBottom;
    private final List<int[]> catRects = new ArrayList<>();
    private final List<ToggleRow> rows = new ArrayList<>();
    private int[] backRect;
    private int[] closeRect;

    public ModsListScreen() {
        super(Component.literal("ADMINCLIENT Mods"));
    }

    @Override
    protected void init() {
        catRects.clear();
        rows.clear();
        left = this.width / 2 - PANEL_W / 2;
        top = Math.max(16, this.height / 2 - panelH() / 2);
        contentTop = top + HEADER_H;
        contentBottom = top + panelH() - BAR_H;

        for (int i = 0; i < CATS.size(); i++) {
            int cy = contentTop + 10 + i * 26;
            catRects.add(new int[]{left + 8, cy, left + SIDEBAR_W - 8, cy + 22});
        }

        int listX = left + SIDEBAR_W + 4;
        int listW = PANEL_W - SIDEBAR_W - 12;
        int y = contentTop + 6;
        for (Module m : MODULES) {
            if (cat == 0 || m.cat().equals(CATS.get(cat))) {
                rows.add(new ToggleRow(listX, y, m));
                y += ROW_H;
            }
        }

        int barTop = contentBottom;
        int btnW = 104;
        backRect = new int[]{left + 12, barTop + 10, left + 12 + btnW, barTop + 32};
        closeRect = new int[]{left + PANEL_W - 12 - btnW, barTop + 10, left + PANEL_W - 12, barTop + 32};
    }

    private int panelH() {
        int rows = 0;
        for (Module m : MODULES) {
            if (cat == 0 || m.cat().equals(CATS.get(cat))) {
                rows++;
            }
        }
        return HEADER_H + 6 + Math.max(rows, 4) * ROW_H + 6 + BAR_H;
    }

    private int switchX(ToggleRow row) {
        return left + PANEL_W - SWITCH_W - 14;
    }

    private boolean in(int[] r, double mx, double my) {
        return mx >= r[0] && mx < r[2] && my >= r[1] && my < r[3];
    }

    @Override
    public boolean mouseClicked(MouseButtonEvent event, boolean doubled) {
        double mx = event.x();
        double my = event.y();
        for (int i = 0; i < catRects.size(); i++) {
            if (in(catRects.get(i), mx, my)) {
                if (cat != i) {
                    cat = i;
                    this.init(this.width, this.height);
                }
                return true;
            }
        }
        for (ToggleRow row : rows) {
            int sx = switchX(row);
            if (mx >= sx && mx < sx + SWITCH_W && my >= row.y() && my < row.y() + SWITCH_H + 8) {
                boolean now = !row.m().get().getAsBoolean();
                row.m().set().accept(now);
                AdminClient.CONFIG.save();
                return true;
            }
        }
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
        return super.mouseClicked(event, doubled);
    }

    @Override
    public void onClose() {
        AdminClient.CONFIG.save();
        super.onClose();
    }

    @Override
    public void extractRenderState(GuiGraphicsExtractor g, int mouseX, int mouseY, float delta) {
        super.extractRenderState(g, mouseX, mouseY, delta);
        int right = left + PANEL_W;
        int bottom = top + panelH();
        int cx = this.width / 2;

        g.fill(left - 1, top - 1, right + 1, bottom + 1, PANEL_EDGE);
        g.fill(left, top, right, bottom, PANEL);
        g.fill(left, top, right, top + 2, RED);
        g.fill(left, bottom - 2, right, bottom, DARK_RED);

        g.centeredText(this.font, "ADMINCLIENT", cx, top + 8, RED);
        g.centeredText(this.font, "MODS \u00b7 PLAY DIFFERENT.", cx, top + 22, MUTED);

        g.fill(left + 6, contentTop, left + SIDEBAR_W, contentBottom, 0xFF101012);
        for (int i = 0; i < catRects.size(); i++) {
            int[] r = catRects.get(i);
            boolean active = cat == i;
            boolean hover = in(r, mouseX, mouseY);
            if (active) {
                g.fill(r[0], r[1], r[2], r[3], HOVER);
                g.fill(r[0], r[1], r[0] + 2, r[3], RED);
            } else if (hover) {
                g.fill(r[0], r[1], r[2], r[3], 0x18ffffff);
            }
            g.text(this.font, CATS.get(i), r[0] + 10, r[1] + 7, active ? WHITE : MUTED, true);
        }

        for (ToggleRow row : rows) {
            boolean hover = mouseX >= row.x() && mouseX < right - 4 && mouseY >= row.y() - 3 && mouseY < row.y() + ROW_H - 3;
            if (hover) {
                g.fill(row.x(), row.y() - 3, right - 4, row.y() + ROW_H - 3, HOVER);
            }
            g.text(this.font, row.m().name(), row.x() + 6, row.y(), WHITE, true);
            g.text(this.font, row.m().desc(), row.x() + 6, row.y() + 10, MUTED, true);

            boolean on = row.m().get().getAsBoolean();
            int sx = switchX(row);
            g.fill(sx, row.y() + 2, sx + SWITCH_W, row.y() + 2 + SWITCH_H, on ? RED : SWITCH_OFF);
            int knobX = on ? sx + SWITCH_W - 10 : sx + 2;
            g.fill(knobX, row.y() + 4, knobX + 8, row.y() + 2 + SWITCH_H - 2, KNOB);
        }

        drawTextButton(g, backRect, "ZUR\u00dcCK", in(backRect, mouseX, mouseY));
        drawTextButton(g, closeRect, "SCHLIESSEN", in(closeRect, mouseX, mouseY));
    }

    private void drawTextButton(GuiGraphicsExtractor g, int[] r, String label, boolean hover) {
        g.fill(r[0], r[1], r[2], r[3], hover ? HOVER : 0xFF111114);
        g.fill(r[0], r[1], r[2], r[1] + 1, hover ? RED : 0xFF2a2a2e);
        g.fill(r[0], r[3] - 1, r[2], r[3], hover ? RED : 0xFF2a2a2e);
        g.centeredText(this.font, label, (r[0] + r[2]) / 2, r[1] + 7, hover ? WHITE : MUTED);
    }
}
