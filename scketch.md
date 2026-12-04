### 1. Describing versus computing

 For positive x, suppose we say:

 │ √x is the nonnegative y such that y² = x.

 Does that statement alone give a computer a method for finding y? Explain.

 ### 2. Improve a guess

 A refinement rule replaces positive guess g with the average of g and x/g.

 Write (improve guess x) without relying on an existing average helper. Calculate (improve 2 9). Is the result closer to 3 than the original
 guess was?

 ### 3. Follow the refinement process

 Use improve according to the rule in question 2:

 ```scheme
   (define (sqrt-iter guess x)
     (if (< (abs (- (* guess guess) x)) 0.001)
         guess
         (sqrt-iter (improve guess x) x)))
 ```

 - What does (sqrt-iter 3 9) return? Is improve called?
 - For (sqrt-iter 2 9), give only the next recursive call. Which argument stays unchanged?

 ### 4. Exercise 1.6 — reason only; do not run

 Someone defines:

 ```scheme
   (define (new-if predicate then-clause else-clause)
     (cond (predicate then-clause)
           (else else-clause)))
 ```

 Replace if with new-if in question 3’s sqrt-iter.

 Under ordinary Scheme applicative-order evaluation, does the revised (sqrt-iter 3 9) return normally? Explain what happens even though its
 predicate is true.

 ### 5. Examine the stopping test

 Using the original if-based procedure:

 ```scheme
   (sqrt-iter 0.02 0.000004)
 ```

 Does its stopping test accept the guess? Compare that guess with the true square root, 0.002. What does this show about the test?