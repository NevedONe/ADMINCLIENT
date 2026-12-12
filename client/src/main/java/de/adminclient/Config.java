package de.adminclient;

import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import net.fabricmc.loader.api.FabricLoader;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class Config {
    public boolean fpsCounter = true;
    public boolean coordinates = true;
    public boolean fullbright = false;

    private static final Gson GSON = new GsonBuilder().setPrettyPrinting().create();
    private final Path file = FabricLoader.getInstance().getConfigDir().resolve("adminclient.json");

    public void load() {
        try {
            if (Files.exists(file)) {
                Config data = GSON.fromJson(Files.readString(file), Config.class);
                if (data != null) {
                    fpsCounter = data.fpsCounter;
                    coordinates = data.coordinates;
                    fullbright = data.fullbright;
                }
            }
        } catch (Exception e) {
            AdminClient.LOGGER.warn("Config konnte nicht geladen werden", e);
        }
    }

    public void save() {
        try {
            Files.createDirectories(file.getParent());
            Files.writeString(file, GSON.toJson(this));
        } catch (IOException e) {
            AdminClient.LOGGER.warn("Config konnte nicht gespeichert werden", e);
        }
    }
}
