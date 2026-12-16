package de.adminclient.client.compat;

import com.mojang.blaze3d.platform.InputConstants;
import de.adminclient.AdminClient;
import net.minecraft.client.Minecraft;
import net.minecraft.client.gui.screens.Screen;
import net.minecraft.client.gui.screens.options.OptionsScreen;
import net.minecraft.util.Util;
import org.lwjgl.glfw.GLFW;

public final class PlatformCompat {
    private PlatformCompat() {
    }

    public static Screen currentScreen(Minecraft client) {
        return client.gui.screen();
    }

    public static InputConstants.Type menuKeyType() {
        return InputConstants.Type.KEYSYM;
    }

    public static int menuKeyCode() {
        return GLFW.GLFW_KEY_RIGHT_SHIFT;
    }

    public static boolean isMenuKeyDown(Minecraft client) {
        return InputConstants.isKeyDown(client.getWindow(), GLFW.GLFW_KEY_RIGHT_SHIFT);
    }

    public static boolean isEscapeKeyDown(Minecraft client) {
        return InputConstants.isKeyDown(client.getWindow(), GLFW.GLFW_KEY_ESCAPE);
    }

    public static Screen optionsScreen(Screen parent, Minecraft client) {
        return new OptionsScreen(parent, client.options, false);
    }

    public static void openUri(String url) {
        try {
            Util.getPlatform().openUri(url);
        } catch (Exception e) {
            AdminClient.LOGGER.warn("Konnte Link nicht oeffnen: " + url, e);
        }
    }
}
