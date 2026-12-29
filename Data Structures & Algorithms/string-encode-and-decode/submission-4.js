class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs) {
        let tr = strs;
        let count = tr.map((i) => i.length + "#" + i);
        return count.join(",");
    }

    decode(enc) {
        if (!enc.includes("#")) return [];
        let cp = enc;
        let arr = [];
        let curpos = 0;
        for (let i = 0; i < enc.length; i++) {
            if (cp[i] === "#") {
                let num = Number(cp.slice(curpos, i));

                arr.push(cp.slice(i + 1, i + num + 1));
                i = i + num + 1;
                curpos = i + 1;
            }
        }

        return arr;
    }
}
