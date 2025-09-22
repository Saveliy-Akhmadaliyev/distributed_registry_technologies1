/**
 * Seminar 2.5 Simple Trie
 */


class TrieNode {
    constructor(key) {
        this.key = key;
        this.children = {};
        this.isWord = false;
    }
}


class Trie {
    constructor() {
        this.root = new TrieNode(null);
    }

    insert(word) {
        // TODO Insert word symbol by symbol
        let current = this.root;

        for (let i = 0; i < word.length; i++) {
            const char = word[i];

            if (!current.children[char]) {
                current.children[char] = new TrieNode(char);
            }

            current = current.children[char];
        }
        current.isWord = true;
    }

    hasNode(word){
        // TODO Check is word in Trie
        return false;
    }

    getAllNodes(){
        // TODO returns all nodes as array
        return [];
    }
}

module.exports = { Trie };
