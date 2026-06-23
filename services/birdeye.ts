import { env } from "@/lib/env";

const BASE_URL = "https://public-api.birdeye.so/defi";

async function request(endpoint: string) {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    headers: {
      "X-API-KEY": env.BIRDEYE_API_KEY,
      "x-chain": "solana",
    },
    cache: "no-store",
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text);
  }

  return response.json();
}

export async function getTrendingTokens() {
  return request("/token_trending?sort_by=rank&sort_type=asc&offset=0&limit=20");
}

export async function getTokenOverview(address: string) {
  return request(`/token_overview?address=${address}`);
}

export async function getTokenTrades(address: string) {
  return request(`/txs/token?address=${address}&offset=0&limit=20`);
}

export async function getTokenHolders(address: string) {
  return request(`/token_holder?address=${address}&offset=0&limit=20`);
}

export async function getWalletPortfolio(
    wallet: string
) {

    const response = await fetch(

        `https://public-api.birdeye.so/v1/wallet/token_list?wallet=${wallet}`,

        {
            headers: {
                "X-API-KEY":
                    process.env
                        .NEXT_PUBLIC_BIRDEYE_API_KEY!,
            },
        }

    );

    if (!response.ok)
        throw new Error(
            "Portfolio fetch failed"
        );

    const json =
        await response.json();

    return json.data;

}