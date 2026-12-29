class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs) {
        return strs.map((i) => i.length + "#" + i).join(",");
    }

    decode(enc) {
        if (!enc.includes("#")) return [];
        let arr = [];
        let curpos = 0;
        for (let i = 0; i < enc.length; i++) {
            if (enc[i] === "#") {
                let num = Number(enc.slice(curpos, i));

                arr.push(enc.slice(i + 1, i + num + 1));
                i = i + num + 1;
                curpos = i + 1;
            }
        }

        return arr;
    }
}
