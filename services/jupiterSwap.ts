export async function getSwapTransaction(
  quoteResponse: any,
  userPublicKey: string
) {
  const response = await fetch(
    "https://lite-api.jup.ag/swap/v1/swap",
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        quoteResponse,

        userPublicKey,

        wrapAndUnwrapSol: true,

        dynamicComputeUnitLimit: true,

        prioritizationFeeLamports: "auto",
      }),
    }
  );

  if (!response.ok) {
    throw new Error("Failed to create swap transaction");
  }

  return response.json();
}