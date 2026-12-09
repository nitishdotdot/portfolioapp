import { Decimal } from "@prisma/client/runtime/client";
export const sellScrip = async (req, res) => {
    try {
        const jwtToken = req.headers["authorization"]?.split(" ")[1];
        if (jwtToken == null) {
            res.status(400).send("require token");
            return;
        }
        const decoded = jwt.verify(jwtToken, process.env.JWT_SECRET!.toString());
        const data = req.body;
        let wacc;
        try {
            if (data.name && data.sellprice && data.kitta && data.selldatetime) {
                const scripName = (data.name as string).trim().toUpperCase();
                const buyscrip = await prisma.buyscrip.findFirst({
                    where: { name: scripName, userid: Number((decoded as any).id) },
                });
                const sellscriphistory = await prisma.sellscriphistory.findMany({
                    where: { name: scripName, userid: Number((decoded as any).id) },
                });
                if (data.kitta > buyscrip!.kitta) {
                    res.status(400).send("cannot sell");
                    return;
                }
                if (sellscriphistory.length > 0) {
                    // const sellscrip = await prisma.sellscrip.findFirst({
                    //   where: { name: scripName, userid: Number((decoded as any).id) },
                    // });
                    const buyscrip = await prisma.buyscrip.findFirst({
                        where: { userid: Number((decoded as any).id), name: scripName },
                    });
                    for (const scrips of sellscriphistory) {
                        const date1 = data.selldatetime.split("T")[0];
                        const date2 = scrips.selldatetime.toISOString().split("T")[0];
                        if (date1 == date2) {
                            const tax = await prisma.tax.findFirst({ where: { id: 1 } });
                            const sebComm = tax?.sebComm as Decimal;
                            const brComm = tax?.brComm as Decimal;
                            const total =
                                data.sellprice * data.kitta -
                                data.sellprice *
                                data.kitta *
                                Number(brComm?.plus(sebComm).times(1 / 100));
                            let profit = total - Number(buyscrip!.wacc) * data.kitta;
                            let day = 0;
                            const cgt = await prisma.tax.findFirst({ where: { id: 1 } });
                            const buyscriphistory = await prisma.buyscriphistory.findFirst({
                                where: {
                                    userid: Number((decoded as any).id),
                                    name: (data.name as string).toUpperCase(),
                                },
                            });

                            const dateDiff =
                                new Date(data.selldatetime).getTime() -
                                Number(buyscriphistory!.buydatetime);
                            day = Math.floor(dateDiff / (1000 * 60 * 60 * 24));
                            if (profit > 0) {
                                if (day > 365) {
                                    profit = profit - Number(cgt!.longTax.times(profit)) / 100;
                                } else {
                                    profit = profit - Number(cgt!.shortTax.times(profit)) / 100;
                                }
                            }
                            const profitPercent =
                                (profit * 100) / (Number(buyscrip!.wacc) * data.kitta);
                            await prisma.sellscriphistory.create({
                                data: {
                                    name: scripName,
                                    userid: Number((decoded as any).id),
                                    sellprice: data.sellprice,
                                    kitta: data.kitta,
                                    selldatetime: data.selldatetime,
                                    wacc: total / data.kitta,
                                    total: total,
                                    profit: profit,
                                    profitPercent: profitPercent,
                                    holding: day,
                                },
                            });
                            const leftkitta = Number(buyscrip!.kitta) - data.kitta;
                            leftkitta == 0
                                ? await prisma.buyscrip.deleteMany({
                                    where: { userid: (decoded as any).id, name: scripName },
                                })
                                : await prisma.buyscrip.update({
                                    where: {
                                        id: buyscrip?.id,
                                        userid: Number((decoded as any).id),
                                    },
                                    data: {
                                        kitta: leftkitta,
                                        total: leftkitta * Number(buyscrip!.wacc),
                                    },
                                });
                            res.send("ok");
                            return;
                        }
                    }
                    const tax = await prisma.tax.findFirst({ where: { id: 1 } });
                    const sebComm = tax?.sebComm as Decimal;
                    const brComm = tax?.brComm as Decimal;
                    const dpCharge = tax?.dpCharge as number;
                    const total =
                        data.sellprice * data.kitta -
                        data.sellprice *
                        data.kitta *
                        Number(brComm?.plus(sebComm).times(1 / 100)) -
                        dpCharge;
                    let profit = total - Number(buyscrip!.wacc) * data.kitta;
                    const cgt = await prisma.tax.findFirst({ where: { id: 1 } });
                    const buyscriphistory = await prisma.buyscriphistory.findFirst({
                        where: {
                            userid: Number((decoded as any).id),
                            name: (data.name as string).toUpperCase(),
                        },
                    });
                    const dateDiff =
                        new Date(data.selldatetime).getTime() -
                        new Date(buyscriphistory!.buydatetime).getTime();
                    const day = Math.floor(dateDiff / (1000 * 60 * 60 * 24));
                    if (profit > 0) {
                        if (day > 365) {
                            profit = profit - Number(cgt!.longTax.times(profit)) / 100;
                        } else {
                            profit = profit - Number(cgt!.shortTax.times(profit)) / 100;
                        }
                    }
                    const profitPercent =
                        (profit * 100) / (Number(buyscrip!.wacc) * data.kitta);
                    await prisma.sellscriphistory.create({
                        data: {
                            name: scripName,
                            sellprice: data.sellprice,
                            kitta: data.kitta,
                            selldatetime: data.selldatetime,
                            wacc: total / data.kitta,
                            total: total,
                            profit: profit,
                            profitPercent: profitPercent,
                            holding: day,
                            relation: {
                                connect: {
                                    id: Number((decoded as any).id),
                                },
                            },
                        },
                    });
                    const leftkitta = Number(buyscrip!.kitta) - data.kitta;
                    leftkitta == 0
                        ? await prisma.buyscrip.deleteMany({
                            where: { userid: (decoded as any).id, name: scripName },
                        })
                        : await prisma.buyscrip.update({
                            where: {
                                id: buyscrip?.id,
                                userid: Number((decoded as any).id),
                            },
                            data: {
                                kitta: leftkitta,
                                total: leftkitta * Number(buyscrip!.wacc),
                            },
                        });
                    res.send("ok");
                    return;
                }

                const tax = await prisma.tax.findFirst({ where: { id: 1 } });
                const sebComm = tax?.sebComm as Decimal;
                const brComm = tax?.brComm as Decimal;
                const dpCharge = tax?.dpCharge as number;
                const total =
                    data.sellprice * data.kitta -
                    data.sellprice *
                    data.kitta *
                    Number(brComm?.plus(sebComm).times(1 / 100)) -
                    dpCharge;
                const wacc = total / data.kitta;
                let profit = total - Number(buyscrip!.wacc) * data.kitta;
                let day = 0;
                if (profit > 0) {
                    const tax = await prisma.tax.findFirst({ where: { id: 1 } });
                    const buyscriphistory = await prisma.buyscriphistory.findFirst({
                        where: {
                            userid: Number((decoded as any).id),
                            name: (data.name as string).toUpperCase(),
                        },
                    });
                    const dateDiff =
                        new Date(data.selldatetime).getTime() -
                        Number(buyscriphistory!.buydatetime);
                    day = Math.floor(dateDiff / (1000 * 60 * 60 * 24));
                    if (day > 365) {
                        profit = profit - Number(tax?.longTax.times(profit)) / 100;
                    } else {
                        profit = profit - Number(tax?.shortTax.times(profit)) / 100;
                    }
                }
                const name = (data.name as string).trim().toUpperCase();
                const profitPercent =
                    (profit * 100) / (Number(buyscrip!.wacc) * data.kitta);
                await prisma.sellscriphistory.create({
                    data: {
                        name: name,
                        userid: Number((decoded as any).id),
                        sellprice: data.sellprice,
                        kitta: data.kitta,
                        selldatetime: data.selldatetime,
                        wacc: Number(wacc),
                        total: total,
                        profit: profit,
                        profitPercent: profitPercent,
                        holding: day,
                    },
                });
                const leftkitta = Number(buyscrip!.kitta) - data.kitta;

                leftkitta == 0
                    ? await prisma.buyscrip.deleteMany({
                        where: { userid: (decoded as any).id, name: name },
                    })
                    : await prisma.buyscrip.update({
                        where: { id: buyscrip?.id, userid: Number((decoded as any).id) },
                        data: {
                            kitta: leftkitta,
                            total: leftkitta * Number(buyscrip!.wacc),
                        },
                    });
                res.send("done");
            } else {
                res.status(400).send("wrong body");
            }
        } catch (e) {
            console.log(e);
            res.status(404).send("server error");
        }
    } catch (e) {
        res.status(400).send("invalid token");
    }
};