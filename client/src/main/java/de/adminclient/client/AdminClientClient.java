package de.adminclient.client;

import de.adminclient.AdminClient;
import de.adminclient.client.compat.PlatformCompat;
import de.adminclient.client.gui.AdminScreen;
import de.adminclient.client.gui.CosmeticShopScreen;
import de.adminclient.client.gui.HudOverlay;
import de.adminclient.client.gui.ModsListScreen;
import de.adminclient.client.gui.TitleScreenBranding;
import net.fabricmc.api.ClientModInitializer;
import net.fabricmc.fabric.api.client.event.lifecycle.v1.ClientTickEvents;
import net.fabricmc.fabric.api.client.keymapping.v1.KeyMappingHelper;
import net.minecraft.client.KeyMapping;
import net.minecraft.client.Minecraft;
import net.minecraft.client.gui.screens.Screen;
import net.minecraft.client.gui.screens.TitleScreen;
import net.minecraft.resources.Identifier;

public class AdminClientClient implements ClientModInitializer {
    public static KeyMapping openMenu;

    private static boolean mappedMenuKeyWasDown = false;
    private static boolean rawMenuKeyWasDown = false;
    private static boolean rawEscWasDown = false;

    @Override
    public void onInitializeClient() {
        KeyMapping.Category category = KeyMapping.Category.register(
                Identifier.fromNamespaceAndPath("adminclient", "main"));

        openMenu = KeyMappingHelper.registerKeyMapping(new KeyMapping(
                "key.adminclient.menu",
                PlatformCompat.menuKeyType(),
                PlatformCompat.menuKeyCode(),
                category
        ));

        ClientTickEvents.END_CLIENT_TICK.register(AdminClientClient::onEndTick);

        HudOverlay.register();
        TitleScreenBranding.register();

        AdminClient.LOGGER.info("Client-Module bereit: HUD, Mods-GUI, Config");
    }

    private static void onEndTick(Minecraft client) {
        Screen current = PlatformCompat.currentScreen(client);
        if (current == null) {
            boolean down = openMenu.isDown();
            boolean pressed = down && !mappedMenuKeyWasDown;
            mappedMenuKeyWasDown = down;
            if (pressed) {
                openMenu.consumeClick();
                client.setScreenAndShow(new AdminScreen());
            }
        } else if (current instanceof TitleScreen) {
            boolean down = PlatformCompat.isMenuKeyDown(client);
            boolean pressed = down && !rawMenuKeyWasDown;
            rawMenuKeyWasDown = down;
            if (pressed) {
                client.setScreenAndShow(new AdminScreen());
            }
        } else {
            mappedMenuKeyWasDown = false;
            rawMenuKeyWasDown = false;
            // ESC-Fallback fuer unsere Screens: schliesst zuverlaessig,
            // falls der Vanilla-ESC-Pfad nicht durchkommt.
            boolean ours = current instanceof AdminScreen
                    || current instanceof ModsListScreen
                    || current instanceof CosmeticShopScreen;
            if (ours) {
                boolean escDown = PlatformCompat.isEscapeKeyDown(client);
                boolean escPressed = escDown && !rawEscWasDown;
                rawEscWasDown = escDown;
                if (escPressed) {
                    try {
                        current.onClose();
                    } catch (Throwable t) {
                        AdminClient.LOGGER.warn("ESC-Schliessen fehlgeschlagen", t);
                        client.setScreenAndShow(null);
                    }
                }
            } else {
                rawEscWasDown = false;
            }
        }
    }
}
