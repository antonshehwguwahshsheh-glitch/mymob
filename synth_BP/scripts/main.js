import { world } from "@minecraft/server";

world.afterEvents.playerBreakBlock.subscribe((ev) => {
  if (ev.brokenBlockPermutation.type.id === "synth:synth_ore") {
    ev.player.sendMessage("§bСинтез-руда добыта.");
  }
});
