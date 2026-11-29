# What an established equivalence test already buys

Consider two predeclared features. The target for each is a difference in mean yield strength, expressed in units of an engineering margin. A difference strictly between −1 and 1 is acceptable for this example. A difference at either boundary counts as outside. This calculation uses hypothetical data to test the logic of the proposed comparison.

## A benchmark with a known answer

For each feature, apply two one-sided tests of equivalence at a fixed analysis time. The larger one-sided p-value is a valid p-value for the claim that the shift lies outside the acceptable interval. Apply Holm across those p-values before declaring any features equivalent. Valid feature-level tests are essential. Holm accommodates dependence between features; it cannot correct a standard error computed by treating pieces from the same build as independent.

## Operating characteristics under four specified shifts

We generated 50,000 pairs of normal estimates for each scenario. Each estimate has a known standard error of 0.35 margin units; their correlation is 0.5. Both procedures receive exactly the same estimates. The nominal family error level is 5%. Useful decisions count correctly declared equivalent features out of two.

| True mean shifts | Any false declaration, separate tests | Any false declaration, Holm | Useful decisions, separate tests | Useful decisions, Holm |
| --- | --- | --- | --- | --- |
| 0 and 0 | 0% | 0% | 1.548 | 1.436 |
| 0 and 1 | 5.00% | 3.73% | 0.773 | 0.631 |
| 1 and 1 | 8.87% | 4.65% | 0 | 0 |
| 1 and −1 | 10.10% | 5.03% | 0 | 0 |

When both features are at opposite margins, the separate tests declared at least one equivalent in about one in ten simulated experiments. The Holm estimate of 5.03% has Monte Carlo standard error of about 0.10 percentage points. With no true shift, correction costs roughly 0.11 useful decisions per experiment. These figures illustrate the tradeoff under an assumed covariance and known variance. They supply no historical shift, production savings, variance estimate or recommended sample size for a real shop.

## What a new design must improve

Hold the error criterion and both budgets fixed: independent print runs and destructive tests. Let historical records guide where to spend the development budget; reserve the confirmation builds before screening. Estimate gains over valid comparators when history predicts the affected feature, and losses when history points to the wrong feature. Pilot estimates of between-build and between-lot variability must replace the hypothetical standard error before sizing a physical trial.
