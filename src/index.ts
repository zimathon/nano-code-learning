async function main(): Promise<void> {
  console.log("Hello, nano-code learning!");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
