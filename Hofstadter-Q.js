/*
Task:
Today we will be implementing the rather chaotic recursive sequence of integers called Hofstadter Q.
The Hofstadter Q is defined as follows:

As the author states in the aforementioned book:
  It is reminiscent of the Fibonacci definition in that each new value is a sum of two previous values - 
  but not of the immediately previous two values. 
  Instead, the two immediately previous values tell how far to count back to obtain the numbers to be added to make the new value.

The function produces the sequence
1, 1, 2, 3, 3, 4, 5, 5, 6, ..

Test info:
  100 random tests ( LC: 20 )
  0 < n <= 5 000 ( Python: 1 000, LC: 500 ) 
*/


// Solution

const hofstadterQ = n => {
	const res = [1, 1];
	while (res.length < n) {
		const prevIndex1 = res.length - res[res.length - 1], 
          prevIndex2 = res.length - res[res.length - 2];		
		res.push(res[prevIndex1] + res[prevIndex2]);
	}

	return res[res.length - 1];
}

// or

let hofstadterQ = (function() {
  let arr = [1,1,1];
  let f = (n) => {
     if(arr[n] !== undefined) return arr[n];
     else {
       let r = f(n - f(n-1)) + f(n - f(n-2));
       arr[n] = r;
       return r;
     }
  };
  return f;
}());