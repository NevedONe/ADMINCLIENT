package de.adminclient.client.gui;

import de.adminclient.AdminClient;
import net.minecraft.client.Minecraft;
import net.minecraft.client.input.CharacterEvent;
import net.minecraft.client.input.KeyEvent;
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
    private static final int ICON = 0xFFd8d8d8;
    private static final int SWITCH_OFF = 0xFF232327;
    private static final int KNOB = 0xFFEAEAEA;

    private static final int PANEL_W = 470;
    private static final int SIDEBAR_W = 128;
    private static final int HEADER_H = 40;
    private static final int BAR_H = 44;
    private static final int ROW_H = 28;
    private static final int SWITCH_W = 32;
    private static final int SWITCH_H = 12;
    private static final int SEARCH_W = 150;
    private static final int SEARCH_H = 15;
    private static final int BACKSPACE = 259;

    private record Module(String name, String desc, String cat, boolean isNew, BooleanSupplier get, Consumer<Boolean> set) {}

    private record ToggleRow(int x, int y, Module m) {}

    private static final List<String> CATS = List.of("ALLE", "HUD", "WELT", "SONSTIGES");

    private static final List<Module> MODULES = List.of(
            new Module("FPS", "Zeigt deine FPS oben links", "HUD", false, () -> AdminClient.CONFIG.fpsCounter, v -> AdminClient.CONFIG.fpsCounter = v),
            new Module("Koordinaten", "XYZ-Position im HUD", "HUD", false, () -> AdminClient.CONFIG.coordinates, v -> AdminClient.CONFIG.coordinates = v),
            new Module("Server-Info", "Server oder Einzelspieler", "HUD", true, () -> AdminClient.CONFIG.serverInfo, v -> AdminClient.CONFIG.serverInfo = v),
            new Module("Session-Zeit", "Spielzeit der Sitzung", "HUD", true, () -> AdminClient.CONFIG.sessionTime, v -> AdminClient.CONFIG.sessionTime = v),
            new Module("Blickrichtung", "Himmelsrichtung im HUD", "WELT", true, () -> AdminClient.CONFIG.direction, v -> AdminClient.CONFIG.direction = v),
            new Module("Biom", "Aktives Biom im HUD", "WELT", true, () -> AdminClient.CONFIG.biome, v -> AdminClient.CONFIG.biome = v),
            new Module("Fullbright", "Maximale Helligkeit", "SONSTIGES", false, () -> AdminClient.CONFIG.fullbright, v -> {
                AdminClient.CONFIG.fullbright = v;
                AdminScreen.applyFullbright(Minecraft.getInstance(), v);
            })
    );

    private int cat = 0;
    private String search = "";
    private boolean searchActive = false;
    private int top;
    private int left;
    private int contentTop;
    private int contentBottom;
    private final List<int[]> catRects = new ArrayList<>();
    private final List<ToggleRow> rows = new ArrayList<>();
    private int[] searchRect;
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
        String q = search.toLowerCase();
        int y = contentTop + 6;
        for (Module m : MODULES) {
            boolean catOk = cat == 0 || m.cat().equals(CATS.get(cat));
            boolean searchOk = q.isBlank() || m.name().toLowerCase().contains(q) || m.desc().toLowerCase().contains(q);
            if (catOk && searchOk) {
                rows.add(new ToggleRow(listX, y, m));
                y += ROW_H;
            }
        }

        searchRect = new int[]{left + PANEL_W - SEARCH_W - 12, top + 8, left + PANEL_W - 12, top + 8 + SEARCH_H};
        int barTop = contentBottom;
        int btnW = 104;
        backRect = new int[]{left + 12, barTop + 10, left + 12 + btnW, barTop + 32};
        closeRect = new int[]{left + PANEL_W - 12 - btnW, barTop + 10, left + PANEL_W - 12, barTop + 32};
    }

    private int panelH() {
        String q = search.toLowerCase();
        int rows = 0;
        for (Module m : MODULES) {
            boolean catOk = cat == 0 || m.cat().equals(CATS.get(cat));
            boolean searchOk = q.isBlank() || m.name().toLowerCase().contains(q) || m.desc().toLowerCase().contains(q);
            if (catOk && searchOk) {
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
    public boolean keyPressed(KeyEvent event) {
        if (searchActive && event.key() == BACKSPACE && !search.isEmpty()) {
            search = search.substring(0, search.length() - 1);
            this.init(this.width, this.height);
            return true;
        }
        return super.keyPressed(event);
    }

    @Override
    public boolean charTyped(CharacterEvent event) {
        if (searchActive && event.isAllowedChatCharacter()) {
            search += event.codepointAsString();
            this.init(this.width, this.height);
            return true;
        }
        return super.charTyped(event);
    }

    @Override
    public boolean mouseClicked(MouseButtonEvent event, boolean doubled) {
        double mx = event.x();
        double my = event.y();
        searchActive = in(searchRect, mx, my);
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

        int titleX = left + 14;
        g.text(this.font, "ADMINCLIENT", titleX, top + 8, RED, true);
        g.text(this.font, "MODS \u00b7 PLAY DIFFERENT.", titleX, top + 22, MUTED, true);

        boolean searchHover = in(searchRect, mouseX, mouseY);
        g.fill(searchRect[0], searchRect[1], searchRect[2], searchRect[3], 0xFF111114);
        g.fill(searchRect[0], searchRect[1], searchRect[2], searchRect[1] + 1, searchActive ? RED : searchHover ? DARK_RED : 0xFF2a2a2e);
        String shown = search.isEmpty() && !searchActive ? "Suchen..." : (search + (searchActive && (System.currentTimeMillis() / 500) % 2 == 0 ? "_" : ""));
        g.text(this.font, shown, searchRect[0] + 6, searchRect[1] + 4, search.isEmpty() && !searchActive ? MUTED : WHITE, true);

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

        if (rows.isEmpty()) {
            g.text(this.font, "Keine Module gefunden.", left + SIDEBAR_W + 12, contentTop + 12, MUTED, true);
        }

        for (ToggleRow row : rows) {
            boolean hover = mouseX >= row.x() && mouseX < right - 4 && mouseY >= row.y() - 3 && mouseY < row.y() + ROW_H - 3;
            if (hover) {
                g.fill(row.x(), row.y() - 3, right - 4, row.y() + ROW_H - 3, HOVER);
            }
            drawModuleIcon(g, row.m(), row.x() + 6, row.y() + 2, hover ? RED : ICON);

            int nameX = row.x() + 22;
            g.text(this.font, row.m().name(), nameX, row.y(), WHITE, true);
            if (row.m().isNew()) {
                int nw = this.font.width("NEU") + 8;
                int chipY = row.y() - 1;
                g.fill(nameX + this.font.width(row.m().name()) + 5, chipY, nameX + this.font.width(row.m().name()) + 5 + nw, chipY + 10, RED);
                g.text(this.font, "NEU", nameX + this.font.width(row.m().name()) + 9, chipY + 1, WHITE, true);
            }
            g.text(this.font, row.m().desc(), nameX, row.y() + 10, MUTED, true);

            boolean on = row.m().get().getAsBoolean();
            int sx = switchX(row);
            g.fill(sx, row.y() + 2, sx + SWITCH_W, row.y() + 2 + SWITCH_H, on ? RED : SWITCH_OFF);
            int knobX = on ? sx + SWITCH_W - 10 : sx + 2;
            g.fill(knobX, row.y() + 4, knobX + 8, row.y() + 2 + SWITCH_H - 2, KNOB);
        }

        drawTextButton(g, backRect, "ZUR\u00dcCK", in(backRect, mouseX, mouseY));
        drawTextButton(g, closeRect, "SCHLIESSEN", in(closeRect, mouseX, mouseY));
    }

    private void drawModuleIcon(GuiGraphicsExtractor g, Module m, int x, int y, int color) {
        String name = m.name();
        switch (name) {
            case "FPS" -> {
                g.fill(x, y + 5, x + 2, y + 9, color);
                g.fill(x + 2, y + 2, x + 8, y + 12, color);
                g.fill(x + 3, y + 3, x + 7, y + 11, 0xFF0a0a0a);
                g.fill(x + 4, y + 7, x + 7, y + 8, color);
                g.fill(x + 8, y, x + 10, y + 2, color);
            }
            case "Koordinaten" -> {
                g.fill(x + 4, y, x + 6, y + 12, color);
                g.fill(x, y + 5, x + 10, y + 7, color);
            }
            case "Blickrichtung" -> {
                g.fill(x + 4, y, x + 6, y + 9, color);
                g.fill(x + 2, y + 3, x + 8, y + 5, color);
                g.fill(x + 3, y + 9, x + 7, y + 11, DARK_RED);
            }
            case "Biom" -> {
                g.fill(x + 3, y + 1, x + 7, y + 5, color);
                g.fill(x + 2, y + 3, x + 8, y + 7, color);
                g.fill(x + 4, y + 7, x + 6, y + 11, DARK_RED);
            }
            case "Server-Info" -> {
                g.fill(x, y + 8, x + 2, y + 12, color);
                g.fill(x + 3, y + 5, x + 5, y + 12, color);
                g.fill(x + 6, y + 2, x + 8, y + 12, DARK_RED);
            }
            case "Session-Zeit" -> {
                g.fill(x + 2, y + 1, x + 8, y + 2, color);
                g.fill(x + 1, y + 2, x + 9, y + 10, color);
                g.fill(x + 2, y + 3, x + 8, y + 9, 0xFF0a0a0a);
                g.fill(x + 4, y + 4, x + 5, y + 7, color);
                g.fill(x + 5, y + 6, x + 7, y + 7, color);
            }
            case "Fullbright" -> {
                g.fill(x + 3, y + 3, x + 7, y + 7, color);
                g.fill(x + 4, y, x + 6, y + 2, color);
                g.fill(x + 4, y + 8, x + 6, y + 10, color);
                g.fill(x, y + 4, x + 2, y + 6, color);
                g.fill(x + 8, y + 4, x + 10, y + 6, color);
            }
            default -> g.fill(x + 2, y + 2, x + 8, y + 8, color);
        }
    }

    private void drawTextButton(GuiGraphicsExtractor g, int[] r, String label, boolean hover) {
        g.fill(r[0], r[1], r[2], r[3], hover ? HOVER : 0xFF111114);
        g.fill(r[0], r[1], r[2], r[1] + 1, hover ? RED : 0xFF2a2a2e);
        g.fill(r[0], r[3] - 1, r[2], r[3], hover ? RED : 0xFF2a2a2e);
        g.centeredText(this.font, label, (r[0] + r[2]) / 2, r[1] + 7, hover ? WHITE : MUTED);
    }
}
