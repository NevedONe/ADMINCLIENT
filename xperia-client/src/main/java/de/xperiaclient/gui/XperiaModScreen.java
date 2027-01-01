package de.xperiaclient.gui;

import de.xperiaclient.XperiaClient;
import net.minecraft.client.Minecraft;
import net.minecraft.client.gui.GuiGraphicsExtractor;
import net.minecraft.client.gui.screens.Screen;
import net.minecraft.client.input.KeyEvent;
import net.minecraft.client.input.MouseButtonEvent;
import net.minecraft.network.chat.Component;

import java.util.ArrayList;
import java.util.List;
import java.util.function.BooleanSupplier;
import java.util.function.Consumer;

public class XperiaModScreen extends Screen {
    private record Module(String name, String description, BooleanSupplier get, Consumer<Boolean> set) {
    }

    private record Row(int x, int y, int width, int height, Module module) {
    }

    private static final List<Module> MODULES = List.of(
            new Module("FPS", "FPS-Anzeige im HUD", () -> XperiaClient.CONFIG.fpsCounter, value -> XperiaClient.CONFIG.fpsCounter = value),
            new Module("Koordinaten", "XYZ-Position im HUD", () -> XperiaClient.CONFIG.coordinates, value -> XperiaClient.CONFIG.coordinates = value),
            new Module("Server-Info", "Server oder Singleplayer anzeigen", () -> XperiaClient.CONFIG.serverInfo, value -> XperiaClient.CONFIG.serverInfo = value),
            new Module("Sitzungszeit", "Verstrichene Spielzeit anzeigen", () -> XperiaClient.CONFIG.sessionTime, value -> XperiaClient.CONFIG.sessionTime = value),
            new Module("Fullbright", "Maximale Helligkeit", () -> XperiaClient.CONFIG.fullbright, value -> {
                XperiaClient.CONFIG.fullbright = value;
                Minecraft client = Minecraft.getInstance();
                if (client.options != null) client.options.gamma().set(value ? 16.0 : 1.0);
            }),
            new Module("Xperia HUD", "HUD-Komponente ein- oder ausschalten", () -> XperiaClient.CONFIG.hudEnabled, value -> XperiaClient.CONFIG.hudEnabled = value)
    );

    private final List<Row> rows = new ArrayList<>();
    private int panelLeft;
    private int panelTop;
    private int panelWidth;
    private int panelHeight;
    private int[] closeRect = new int[4];

    public XperiaModScreen() {
        super(Component.literal("Xperia Client Mods"));
    }

    @Override
    protected void init() {
        rows.clear();
        panelWidth = Math.min(480, this.width - 20);
        panelHeight = Math.min(380, this.height - 20);
        panelLeft = (this.width - panelWidth) / 2;
        panelTop = (this.height - panelHeight) / 2;
        int rowY = panelTop + 68;
        for (Module module : MODULES) {
            rows.add(new Row(panelLeft + 14, rowY, panelWidth - 28, 36, module));
            rowY += 42;
        }
        closeRect = new int[]{panelLeft + panelWidth - 116, panelTop + panelHeight - 44, panelLeft + panelWidth - 14, panelTop + panelHeight - 14};
    }

    @Override
    public boolean shouldCloseOnEsc() {
        return true;
    }

    @Override
    public boolean keyPressed(KeyEvent event) {
        if (event.isEscape()) {
            onClose();
            return true;
        }
        return super.keyPressed(event);
    }

    @Override
    public boolean mouseClicked(MouseButtonEvent event, boolean doubled) {
        double mouseX = event.x();
        double mouseY = event.y();
        if (inside(closeRect, mouseX, mouseY)) {
            onClose();
            return true;
        }
        for (Row row : rows) {
            if (mouseX >= row.x() && mouseX < row.x() + row.width() && mouseY >= row.y() && mouseY < row.y() + row.height()) {
                Module module = row.module();
                module.set().accept(!module.get().getAsBoolean());
                XperiaClient.CONFIG.save();
                return true;
            }
        }
        return super.mouseClicked(event, doubled);
    }

    private static boolean inside(int[] rectangle, double x, double y) {
        return x >= rectangle[0] && x < rectangle[2] && y >= rectangle[1] && y < rectangle[3];
    }

    @Override
    public void onClose() {
        XperiaClient.CONFIG.save();
        super.onClose();
    }

    @Override
    public void extractRenderState(GuiGraphicsExtractor graphics, int mouseX, int mouseY, float delta) {
        super.extractRenderState(graphics, mouseX, mouseY, delta);
        graphics.fill(0, 0, this.width, this.height, 0xB005080B);
        graphics.fill(panelLeft, panelTop, panelLeft + panelWidth, panelTop + panelHeight, 0xF010150F);
        graphics.fill(panelLeft, panelTop, panelLeft + panelWidth, panelTop + 3, 0xFF42F58B);
        graphics.text(this.font, Component.literal("XPERIA CLIENT"), panelLeft + 16, panelTop + 15, 0xFF42F58B, true);
        graphics.text(this.font, Component.literal("MOD-MENÜ"), panelLeft + 16, panelTop + 34, 0xFFF4F8F5, true);
        graphics.text(this.font, Component.literal("Module und HUD-Einstellungen"), panelLeft + 16, panelTop + 51, 0xFF9AA8A0, true);
        for (Row row : rows) {
            Module module = row.module();
            boolean enabled = module.get().getAsBoolean();
            boolean hovered = mouseX >= row.x() && mouseX < row.x() + row.width() && mouseY >= row.y() && mouseY < row.y() + row.height();
            graphics.fill(row.x(), row.y(), row.x() + row.width(), row.y() + row.height(), hovered ? 0xFF203B28 : 0xFF17251B);
            graphics.text(this.font, Component.literal(module.name()), row.x() + 10, row.y() + 6, 0xFFF4F8F5, true);
            graphics.text(this.font, Component.literal(module.description()), row.x() + 10, row.y() + 21, 0xFF9AA8A0, true);
            int toggleX = row.x() + row.width() - 48;
            int toggleY = row.y() + 11;
            graphics.fill(toggleX, toggleY, toggleX + 32, toggleY + 14, enabled ? 0xFF42F58B : 0xFF46534A);
            graphics.text(this.font, Component.literal(enabled ? "ON" : "OFF"), toggleX - 30, toggleY + 3, enabled ? 0xFF42F58B : 0xFF9AA8A0, true);
        }
        graphics.fill(closeRect[0], closeRect[1], closeRect[2], closeRect[3], 0xFF203B28);
        graphics.text(this.font, Component.literal("SCHLIESSEN"), closeRect[0] + 12, closeRect[1] + 8, 0xFFF4F8F5, true);
        graphics.text(this.font, Component.literal("RECHTS-SHIFT / ESC"), panelLeft + 16, closeRect[1] + 8, 0xFF9AA8A0, true);
    }
}
