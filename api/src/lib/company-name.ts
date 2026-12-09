export async function getLtp(stockName: string) {
    const response = await fetch(
        `https://sharebazaar.vercel.app/api?symbol=${stockName}`
    );

    if (response.status == 200) {
        const data = await response.json();
        const ltp = data.ltp ?? 0;
        const company_name = data.company_name ?? "";
        return { ltp, company_name };
    }
}