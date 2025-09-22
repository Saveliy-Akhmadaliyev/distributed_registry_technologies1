/**
 * Seminar 2.3 Binary search tree
 */

class Node {
    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
    }
}


class Tree {
    constructor() {
        this.root = null;
    }

    addNode(node){
        // TODO 1 Implement 
        if (this.root === null) {
            this.root = node
        }else{
            let current = this.root;
            let flag = true;
            while (flag) {
                if (node.data < current.data) {
                    if (current.left === null) {
                        current.left = node;
                        flag = false;
                    }
                    current = current.left;
                } else {
                    if (current.right === null) {
                        current.right = node;
                        flag = false;
                    }
                    current = current.right;
                }
            }
        }
    }



    hasNode(data){
        // TODO 2 Implement 
        let current = this.root;
        while (current !== null) {
            if (current.data === data){
                return true;
            }
            if (data < current.data){
                current = current.left;
            }
            else{
                current = current.right;
            }
        }
        return false;
    }
}



module.exports = { Node, Tree }
