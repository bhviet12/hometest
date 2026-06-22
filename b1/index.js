// Problem 1: Three ways to sum to n
// Input: n - any integer (result < Number.MAX_SAFE_INTEGER)
// Output: return - summation to n, i.e. sum_to_n(5) === 1 + 2 + 3 + 4 + 5 === 15

// Implementation A: Mathematical formula (Gauss's formula)
// Uses the closed-form arithmetic series formula: n*(n+1)/2
// Handles n <= 0 by returning 0 (consistent with the other implementations)
// Time complexity: O(1) - constant time
// Space complexity: O(1) - constant space
var sum_to_n_a = function(n) {
 if (n <= 0) return 0;
 return n * (n + 1) / 2;
};


var sum_to_n_b = function(n) {
 let sum = 0;
 for (let i = 1; i <= n; i++) {
 sum += i;
 }
 return sum;
};


var sum_to_n_c = function(n) {
 if (n <= 0) return 0;
 return n + sum_to_n_c(n - 1);
};


function assertEqual(actual, expected, label) {
 if (actual !== expected) {
 console.error(`FAIL: ${label} — expected ${expected}, got ${actual}`);
 process.exit(1);
 }
 console.log(`PASS: ${label} = ${actual}`);
}

function testSumToN(fn, label) {
 assertEqual(fn(1), 1, `${label}(1)`);
 assertEqual(fn(5), 15, `${label}(5)`);
 assertEqual(fn(10), 55, `${label}(10)`);
 assertEqual(fn(100), 5050, `${label}(100)`);

 // Edge cases: n <= 0 returns 0.
 assertEqual(fn(0), 0, `${label}(0)`);
 assertEqual(fn(-1), 0, `${label}(-1)`);
 assertEqual(fn(-3), 0, `${label}(-3)`);

 assertEqual(fn(1000), 500500, `${label}(1000)`);
 // Recursion would overflow the stack at 1M; skip for sum_to_n_c.
 if (label === 'sum_to_n_a' || label === 'sum_to_n_b') {
 assertEqual(fn(1000000), 500000500000, `${label}(1000000)`);
  }
}

console.log('--- Testing sum_to_n_a (formula) ---');
testSumToN(sum_to_n_a, 'sum_to_n_a');

console.log('\n--- Testing sum_to_n_b (loop) ---');
testSumToN(sum_to_n_b, 'sum_to_n_b');

console.log('\n--- Testing sum_to_n_c (recursion) ---');
testSumToN(sum_to_n_c, 'sum_to_n_c');

console.log('\nAll tests passed.');
