package de.adminclient.client;

import de.adminclient.AdminClient;
import de.adminclient.client.gui.AdminScreen;
import de.adminclient.client.gui.HudOverlay;
import net.fabricmc.api.ClientModInitializer;
import net.fabricmc.fabric.api.client.event.lifecycle.v1.ClientTickEvents;
import net.fabricmc.fabric.api.client.keybinding.v1.KeyBindingHelper;
import net.minecraft.client.MinecraftClient;
import net.minecraft.client.option.KeyBinding;
import net.minecraft.client.util.InputUtil;
import org.lwjgl.glfw.GLFW;

public class AdminClientClient implements ClientModInitializer {
    public static KeyBinding openMenu;

    @Override
    public void onInitializeClient() {
        openMenu = KeyBindingHelper.registerKeyBinding(new KeyBinding(
                "key.adminclient.menu",
                InputUtil.Type.KEYSYM,
                GLFW.GLFW_KEY_O,
                "category.adminclient"
        ));

        ClientTickEvents.END_CLIENT_TICK.register((client) -> {
            while (openMenu.wasPressed()) {
                client.setScreen(new AdminScreen());
            }
        });

        HudOverlay.register();

        AdminClient.LOGGER.info("Client-Module bereit: HUD, Mods-GUI, Config");
    }
}
