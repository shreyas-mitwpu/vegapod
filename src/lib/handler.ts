export function braking_parser(data: string) {
    const trimmed = data.slice(3, -1);
    const parts = trimmed.split(':');
    const floatValues = parts.slice(0, 4).map(Number);
    const flags = parts.slice(4).map(v => v === '1');
    // console.log(floatValues);
    return {
        p1: floatValues[0],
        p2: floatValues[1],
        p3: floatValues[2],
        p4: floatValues[3],
        bs: flags[0],
        e1: flags[1],
        e2: flags[2],
        e3: flags[3],
        e4: flags[4],
        tl: flags[5],
        tr: flags[6],
        bl: flags[7],
        br: flags[8]
    };
}


export function cooling_parser(data: string) {
    const trimmed = data.slice(3, -1);
    const parts = trimmed.split(':');
    const tempratures = parts.slice(0, 20).map(Number);
    return {
        t1: tempratures[0],
        t2: tempratures[1],
        t3: tempratures[2],
        t4: tempratures[3],
        t5: tempratures[4],
        t6: tempratures[5],
        t7: tempratures[6],
        t8: tempratures[7],
        t9: tempratures[8],
        t10: tempratures[9],
        t11: tempratures[10],
        t12: tempratures[11],
        t13: tempratures[12],
        t14: tempratures[13],
        t15: tempratures[14],
        t16: tempratures[15],
        t17: tempratures[16],
        t18: tempratures[17],
        t19: tempratures[18],
        t20: tempratures[19],
        FS1: parts[20],
        FS2: parts[21],
        LS: parts[22],
        PS: parts[23] === '1',
        TEF: parts[24] === '1',
        FSEF: parts[25] === '1',
        LSEF: parts[26] === '1',
    };
}
