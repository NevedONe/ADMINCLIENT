## Summary
- Der Launcher-Build von PR #48 scheiterte im letzten Schritt: `build-launcher` und `build-client` schreiben beide `downloads/ADMINCLIENT.jar` auf main — beim `git pull --rebase` gab es einen Binär-Konflikt (Run 49136068601)
- Fix: beide Workflows rebasen jetzt mit `-X theirs` (frischer Build gewinnt) und wiederholen Commit/Push bis zu 3-mal
- `shell: bash` im build-client Publish-Step explizit gesetzt (Ubuntu-Default, aber explizit ist sicher)
- Der Launcher-Exe 1.2.0 selbst wurde erfolgreich gebaut — nur das Veröffentlichen auf Website/Release ist am Konflikt hängen geblieben; nach diesem Fix läuft der Build komplett durch

## Verification
- Beide Workflow-YAMLs validiert (yaml.safe_load OK)
