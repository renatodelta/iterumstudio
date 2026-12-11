import { execSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import path from "node:path";

const outDir = path.join(process.cwd(), "videos", "instagram", "beleza");
mkdirSync(outDir, { recursive: true });

const reels = [
  {
    id: "BelezaReel1-MaosOcupadas",
    file: "01-maos-ocupadas.mp4",
  },
  {
    id: "BelezaReel2-CombosAutomaticos",
    file: "02-combos-automaticos.mp4",
  },
  {
    id: "BelezaReel3-ZeroCadeiraVazia",
    file: "03-zero-cadeira-vazia.mp4",
  },
];

for (const reel of reels) {
  const outPath = path.join(outDir, reel.file);
  console.log(`\n🎬 Renderizando ${reel.id} -> ${outPath}`);
  execSync(
    `npx remotion render remotion/index.ts ${reel.id} "${outPath}" --codec=h264`,
    { stdio: "inherit" }
  );
}

console.log("\n✅ Todos os 3 Reels de Beleza foram gerados com sucesso em videos/instagram/beleza/");
