# Chapter: Linear interpolation

This is an original synthetic source for reviewing guided-study, not a learner's study record. Paragraph and example labels are stable source locators.

## Purpose

[P1] Linear interpolation estimates a value between two observations by assuming a straight line between them. The advertised learning objective is to calculate an intermediate value from two endpoints. Connecting observations with a line also gives a compact graphical representation of the data.

## Method

[M1] Let the endpoints be (t0, y0) and (t1, y1). At a target t, calculate the fraction f = (t - t0) / (t1 - t0), then y = y0 + f * (y1 - y0). The fraction describes how far the target lies along the interval; the change in y is the same fraction of the endpoint difference.

[M2] The endpoint coordinates t0 and t1 must be distinct. Equal coordinates make the denominator zero. A target outside the endpoint interval is extrapolation, not interpolation: the straight-line assumption between observations does not establish that the trend continues beyond them. Interpolation also assumes the straight line is an appropriate approximation within the interval; observations alone do not guarantee that the real relationship is linear.

## Worked examples

[E1] A sensor reads 10 degrees at 0 seconds and 30 degrees at 10 seconds. At 5 seconds, f = 1/2 and the interpolated reading is 20 degrees.

[E2] A sensor reads 100 degrees at 2 seconds and 120 degrees at 6 seconds. At 4 seconds, f = 1/2 and the interpolated reading is 110 degrees. This repeats the midpoint calculation with different values.

[E3] A sensor reads 10 degrees at 0 seconds and 34 degrees at 2 minutes. To estimate the reading at 60 seconds, first express every time coordinate in the same unit: 2 minutes is 120 seconds. Then f = 1/2 and the reading is 22 degrees. Subtracting raw numbers expressed in different units would produce an invalid fraction. The conversion requirement applies beyond this example, even though it is not listed in the advertised learning objective or exercise below.

## Reference table

[T1] Use this table when converting time coordinates. Exact conversion factors are lookup material, not a requirement to memorize this table. Select the appropriate factor and put all time coordinates into a common unit before applying the method.

| Unit   | Seconds per unit |
| ------ | ---------------- |
| Minute | 60               |
| Hour   | 3600             |
| Day    | 86400            |

## Exercise

[Q1] The endpoints are (0 seconds, 4 degrees) and (8 seconds, 20 degrees). Estimate the value at 2 seconds and explain the fraction used.
