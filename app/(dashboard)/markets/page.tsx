import TrendingTable from "@/components/market/TrendingTable";

interface Props{
    searchParams: Promise<{
        q?:string;
    }>
}

export default async function MarketsPage({
    searchParams
}:Props){

    const {q=""}=await searchParams;

    return(

        <main className="space-y-8">

            <div>
                <h1 className="text-4xl font-bold">
                Markets
                </h1>

                <p className="text-zinc-400 mt-2">
                Discover trending Solana tokens
                </p>
            </div>

            <TrendingTable search={q}/>

        </main>

    );

}