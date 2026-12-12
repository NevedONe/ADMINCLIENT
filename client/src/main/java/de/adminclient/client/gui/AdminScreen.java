package de.adminclient.client.gui;

import de.adminclient.AdminClient;
import net.minecraft.client.Minecraft;
import net.minecraft.client.gui.GuiGraphics;
import net.minecraft.client.gui.components.Button;
import net.minecraft.client.gui.screens.Screen;
import net.minecraft.network.chat.Component;

public class AdminScreen extends Screen {
    private static final int RED = 0xFFe50924;
    private static final int DARK_RED = 0xFF790014;
    private static final int PANEL = 0xF50a0a0a;
    private static final int LINE = 0x66e50924;
    private static final int MUTED = 0xFF9a9a9a;

    private Button fpsButton;
    private Button coordsButton;
    private Button fullbrightButton;

    private int top;
    private int panelLeft;
    private int panelRight;

    public AdminScreen() {
        super(Component.literal("ADMINCLIENT"));
    }

    private int centerX() {
        return this.width / 2;
    }

    @Override
    protected void init() {
        int cx = centerX();
        top = Math.max(40, this.height / 2 - 100);
        panelLeft = cx - 170;
        panelRight = cx + 170;

        fpsButton = addToggle(AdminClient.CONFIG.fpsCounter, "FPS-Anzeige", top + 34, () -> {
            AdminClient.CONFIG.fpsCounter = !AdminClient.CONFIG.fpsCounter;
            return AdminClient.CONFIG.fpsCounter;
        });
        coordsButton = addToggle(AdminClient.CONFIG.coordinates, "Koordinaten", top + 60, () -> {
            AdminClient.CONFIG.coordinates = !AdminClient.CONFIG.coordinates;
            return AdminClient.CONFIG.coordinates;
        });
        fullbrightButton = addToggle(AdminClient.CONFIG.fullbright, "Fullbright", top + 86, () -> {
            AdminClient.CONFIG.fullbright = !AdminClient.CONFIG.fullbright;
            applyFullbright(this.minecraft, AdminClient.CONFIG.fullbright);
            return AdminClient.CONFIG.fullbright;
        });

        Button cosmeticsButton = Button.builder(Component.literal("Cosmetics - kommen mit dem naechsten Update"),
                        (b) -> {
                        })
                .bounds(cx - 150, top + 120, 300, 20)
                .build();
        cosmeticsButton.active = false;
        addRenderableWidget(cosmeticsButton);

        addRenderableWidget(Button.builder(Component.literal("Fertig"), (b) -> onClose())
                .bounds(cx - 150, top + 172, 300, 20)
                .build());
    }

    private Button addToggle(boolean initial, String name, int y, java.util.function.BooleanSupplier flip) {
        Button button = Button.builder(toggleLabel(name, initial), (b) -> {
            boolean now = flip.getAsBoolean();
            b.setMessage(toggleLabel(name, now));
            AdminClient.CONFIG.save();
        }).bounds(centerX() - 150, y, 300, 20).build();
        addRenderableWidget(button);
        return button;
    }

    private static Component toggleLabel(String name, boolean on) {
        return Component.literal(name + ": " + (on ? "AN" : "AUS"));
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
    public boolean isPauseScreen() {
        return false;
    }

    @Override
    public void renderBackground(GuiGraphics context, int mouseX, int mouseY, float delta) {
        super.renderBackground(context, mouseX, mouseY, delta);
        int cx = centerX();

        context.fill(panelLeft, top, panelRight, top + 204, PANEL);
        context.fill(panelLeft, top, panelRight, top + 2, RED);
        context.fill(panelLeft, top + 2, panelLeft + 1, top + 204, LINE);
        context.fill(panelRight - 1, top + 2, panelRight, top + 204, LINE);
        context.fill(panelLeft, top + 203, panelRight, top + 204, DARK_RED);

        context.drawCenteredString(this.font, this.title, cx, top + 12, RED);
        context.drawCenteredString(this.font, Component.literal("PLAY DIFFERENT."), cx, top + 24, MUTED);
    }
}
