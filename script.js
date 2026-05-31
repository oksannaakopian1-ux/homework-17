function compareWordLengths(word1, word2) {
   
    if (word1.length === word2.length) {
        return true;
    } else {
        return false;
    }
}

// მაგალითები:
console.log(compareWordLengths("სახლი", "ხეები")); 
console.log(compareWordLengths("კატა", "მანქანა"));