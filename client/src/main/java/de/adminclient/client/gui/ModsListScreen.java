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
    private long openTime;

    public ModsListScreen() {
        super(Component.literal("ADMINCLIENT Mods"));
    }

    @Override
    protected void init() {
        openTime = System.currentTimeMillis();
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

        // Oeffnungs-Animation: komplettes Panel gleitet sanft nach oben
        float ease = UiFx.easeOut((System.currentTimeMillis() - openTime) / 380f);
        int oy = -Math.round((1f - ease) * 26f);

        // Schatten + Glas-Panel mit Verlauf
        UiFx.shadow(g, left, top + oy, right, bottom + oy, 12);
        UiFx.vGradient(g, left, top + oy, right, bottom + oy, 0xF2160e11, 0xEA0a0509);
        UiFx.rrectBorder(g, left, top + oy, right, bottom + oy, 12, 0x30ffffff);
        // rote Glow-Kante oben
        g.fill(left + 16, top + oy, right - 16, top + oy + 2, RED);
        g.fill(left + 26, top + oy + 2, right - 26, top + oy + 3, 0x60e50924);

        int titleX = left + 14;
        g.text(this.font, "ADMINCLIENT", titleX, top + oy + 8, RED, true);
        g.text(this.font, "MODS \u00b7 PLAY DIFFERENT.", titleX, top + oy + 22, MUTED, true);

        // Suchfeld (abgerundet, glueht wenn aktiv)
        boolean searchHover = in(searchRect, mouseX, mouseY);
        int srY = searchRect[1] + oy;
        UiFx.rrect(g, searchRect[0], srY, searchRect[2], srY + SEARCH_H, 7, 0xFF121015);
        UiFx.rrectBorder(g, searchRect[0], srY, searchRect[2], srY + SEARCH_H, 7,
                searchActive ? RED : searchHover ? 0x50e50924 : 0x30ffffff);
        if (searchActive) {
            UiFx.rrect(g, searchRect[0] - 1, srY - 1, searchRect[2] + 1, srY + SEARCH_H + 1, 8, 0x25e50924);
        }
        // Lupen-Icon
        int lx = searchRect[0] + 5, ly = srY + 4;
        g.fill(lx + 3, ly, lx + 7, ly + 1, ICON);
        g.fill(lx + 2, ly + 1, lx + 8, ly + 5, ICON);
        g.fill(lx + 3, ly + 2, lx + 7, ly + 4, 0xFF121015);
        g.fill(lx, ly + 5, lx + 3, ly + 6, ICON);
        String shown = search.isEmpty() && !searchActive ? "Suchen..." : (search + (searchActive && (System.currentTimeMillis() / 500) % 2 == 0 ? "_" : ""));
        g.text(this.font, shown, searchRect[0] + 16, srY + 4, search.isEmpty() && !searchActive ? MUTED : WHITE, true);

        // Sidebar (abgerundet)
        UiFx.rrect(g, left + 6, contentTop + oy, left + SIDEBAR_W, contentBottom + oy, 8, 0xFF101012);
        for (int i = 0; i < catRects.size(); i++) {
            int[] r = catRects.get(i);
            boolean active = cat == i;
            boolean hover = in(r, mouseX, mouseY);
            int ry = r[1] + oy;
            if (active) {
                UiFx.rrect(g, r[0] - 1, ry - 1, r[2] + 1, ry + 23, 7, 0x45e50924);
                UiFx.vGradient(g, r[0], ry, r[2], ry + 22, 0xFFc50b1f, 0xFF8f0517);
                g.fill(r[0] - 4, ry + 3, r[0] - 2, ry + 19, RED);
            } else if (hover) {
                UiFx.rrect(g, r[0] + 2, ry, r[2] - 2, ry + 22, 6, 0x16ffffff);
            }
            g.text(this.font, CATS.get(i), r[0] + 10, ry + 7, active ? WHITE : MUTED, true);
        }

        if (rows.isEmpty()) {
            g.text(this.font, "Keine Module gefunden.", left + SIDEBAR_W + 12, contentTop + oy + 12, MUTED, true);
        }

        for (ToggleRow row : rows) {
            boolean hover = mouseX >= row.x() && mouseX < right - 4 && mouseY >= row.y() - 3 && mouseY < row.y() + ROW_H - 3;
            int ry = row.y() + oy;
            if (hover) {
                UiFx.rrect(g, row.x() - 2, ry - 3, right - 4, ry + ROW_H - 3, 7, 0x22e50924);
                g.fill(row.x() - 2, ry - 3, row.x() - 1, ry + ROW_H - 3, 0x60e50924);
            }
            // Icon in kleiner abgerundeter Kachel
            UiFx.rrect(g, row.x() + 3, ry, row.x() + 17, ry + 14, 5, 0xFF151114);
            UiFx.rrectBorder(g, row.x() + 3, ry, row.x() + 17, ry + 14, 5, hover ? 0x50e50924 : 0x28ffffff);
            drawModuleIcon(g, row.m(), row.x() + 6, ry + 2, hover ? RED : ICON);

            int nameX = row.x() + 22;
            g.text(this.font, row.m().name(), nameX, ry, WHITE, true);
            if (row.m().isNew()) {
                int nw = this.font.width("NEU") + 8;
                int chipY = ry - 1;
                int chipX = nameX + this.font.width(row.m().name()) + 5;
                UiFx.rrect(g, chipX, chipY, chipX + nw, chipY + 10, 5, RED);
                g.text(this.font, "NEU", chipX + 4, chipY + 1, WHITE, true);
            }
            g.text(this.font, row.m().desc(), nameX, ry + 10, MUTED, true);

            // Schalter als Pille mit Glueh-Spur
            boolean on = row.m().get().getAsBoolean();
            int sx = switchX(row);
            int sy2 = ry + 2;
            if (on) {
                UiFx.rrect(g, sx - 1, sy2 - 1, sx + SWITCH_W + 1, sy2 + SWITCH_H + 1, 7, 0x50e50924);
            }
            UiFx.rrect(g, sx, sy2, sx + SWITCH_W, sy2 + SWITCH_H, 6, on ? RED : SWITCH_OFF);
            int knobX = on ? sx + SWITCH_W - 10 : sx + 2;
            UiFx.rrect(g, knobX, sy2 + 2, knobX + 8, sy2 + SWITCH_H - 2, 3, KNOB);
        }

        drawTextButton(g, shift(backRect, oy), "ZUR\u00dcCK", in(backRect, mouseX, mouseY));
        drawTextButton(g, shift(closeRect, oy), "SCHLIESSEN", in(closeRect, mouseX, mouseY));
    }

    private static int[] shift(int[] r, int dy) {
        return new int[]{r[0], r[1] + dy, r[2], r[3] + dy};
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
        UiFx.shadow(g, r[0], r[1], r[2], r[3], 7);
        UiFx.vGradient(g, r[0], r[1], r[2], r[3], hover ? 0xFF3a1218 : 0xFF191316, hover ? 0xFF230609 : 0xFF0f0a0c);
        UiFx.rrectBorder(g, r[0], r[1], r[2], r[3], 7, hover ? RED : 0x38ffffff);
        g.centeredText(this.font, label, (r[0] + r[2]) / 2, r[1] + 7, hover ? WHITE : MUTED);
    }
}
