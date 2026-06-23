const JUPITER_API = "https://lite-api.jup.ag/swap/v1";

export async function getQuote(
  inputMint: string,
  outputMint: string,
  amount: number
) {
  const res = await fetch(
    `${JUPITER_API}/quote?inputMint=${inputMint}&outputMint=${outputMint}&amount=${amount}&slippageBps=50`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch quote");
  }

  return res.json();
}