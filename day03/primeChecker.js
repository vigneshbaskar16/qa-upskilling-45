function isPrime(n) {
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}
console.log(`Is 17 prime? ${isPrime(17)}`);
console.log(`Is 18 prime? ${isPrime(18)}`);