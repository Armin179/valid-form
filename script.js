/**
 * @param {string} word
 * @return {boolean}
 */

const isValid = function(word) {
    if(!/^[a-zA-Z0-9]+$/.test(word)) return false;

    if(word.length < 3) return false;

    if(!/[aeiou]/i.test(word)) return false;

    if (!word.match(/[bcdfghjklmnpqrstvwxyz]/i)) return false;

    return true;
};