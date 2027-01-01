package de.xperiaclient;

import de.xperiaclient.compat.PlatformCompat;
import de.xperiaclient.gui.HudOverlay;
import de.xperiaclient.gui.XperiaModScreen;
import net.fabricmc.api.ClientModInitializer;
import net.fabricmc.fabric.api.client.event.lifecycle.v1.ClientTickEvents;
import net.minecraft.client.Minecraft;
import net.minecraft.client.gui.screens.Screen;
import net.minecraft.client.gui.screens.TitleScreen;

public class XperiaClientPlugin implements ClientModInitializer {
    private boolean shiftWasDown;

    @Override
    public void onInitializeClient() {
        ClientTickEvents.END_CLIENT_TICK.register(this::onEndTick);
        HudOverlay.register();
    }

    private void onEndTick(Minecraft client) {
        Screen current = PlatformCompat.currentScreen(client);
        boolean down = PlatformCompat.isMenuKeyDown(client);
        boolean pressed = down && !shiftWasDown;
        shiftWasDown = down;
        if (!pressed) return;
        if (current instanceof XperiaModScreen) {
            client.setScreenAndShow(null);
            return;
        }
        if (current == null || current instanceof TitleScreen) {
            client.setScreenAndShow(new XperiaModScreen());
        }
    }
}
