package de.adminclient;

import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import net.fabricmc.loader.api.FabricLoader;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;

public class Config {
    public boolean fpsCounter = true;
    public boolean coordinates = true;
    public boolean direction = true;
    public boolean biome = false;
    public boolean serverInfo = true;
    public boolean sessionTime = false;
    public boolean fullbright = false;
    public int coins = 0;
    public String lastBonus = "";
    public List<String> owned = new ArrayList<>();
    public List<String> equipped = new ArrayList<>();

    private static final Gson GSON = new GsonBuilder().setPrettyPrinting().create();
    private final Path file = FabricLoader.getInstance().getConfigDir().resolve("adminclient.json");

    public void load() {
        try {
            if (Files.exists(file)) {
                Config data = GSON.fromJson(Files.readString(file), Config.class);
                if (data != null) {
                    fpsCounter = data.fpsCounter;
                    coordinates = data.coordinates;
                    direction = data.direction;
                    biome = data.biome;
                    serverInfo = data.serverInfo;
                    sessionTime = data.sessionTime;
                    fullbright = data.fullbright;
                    coins = Math.max(0, data.coins);
                    lastBonus = data.lastBonus != null ? data.lastBonus : "";
                    owned = data.owned != null ? data.owned : new ArrayList<>();
                    equipped = data.equipped != null ? data.equipped : new ArrayList<>();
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
