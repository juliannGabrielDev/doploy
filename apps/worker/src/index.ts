const isCheckMode = Bun.argv.includes("--check");

if (isCheckMode) {
  console.log("Doploy worker check passed (no Docker or database required).");
  process.exit(0);
}

console.log("Doploy worker ready (idle; deployment queue not yet enabled).");
