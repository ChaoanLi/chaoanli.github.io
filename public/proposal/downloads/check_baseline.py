"""Illustrate fixed-schedule equivalence tests. All scales and inputs are hypothetical."""
from math import erf, sqrt
from random import Random

TRIALS = 50000
SE = 0.35
RHO = 0.5
ALPHA = 0.05


def cdf(x):
    return (1 + erf(x / sqrt(2))) / 2


def run(shifts):
    rng = Random(2328395)
    totals = [[0, 0] for _ in range(2)]
    for _ in range(TRIALS):
        first, other = rng.gauss(0, 1), rng.gauss(0, 1)
        errors = (first, RHO * first + sqrt(1 - RHO**2) * other)
        observed = [shift + SE * error for shift, error in zip(shifts, errors)]
        # Symmetric equivalence margin of one, standardized known standard error.
        p = [cdf((abs(value) - 1) / SE) for value in observed]
        ordering = sorted(range(2), key=p.__getitem__)
        holm = set()
        for rank, index in enumerate(ordering):
            if p[index] > ALPHA / (2 - rank):
                break
            holm.add(index)
        for count, declared in zip(totals, ({i for i in range(2) if p[i] <= ALPHA}, holm)):
            count[0] += any(abs(shifts[i]) >= 1 for i in declared)
            count[1] += sum(abs(shifts[i]) < 1 for i in declared)
    return [[round(value / TRIALS, 4) for value in count] for count in totals]


if __name__ == "__main__":
    for scenario in [(0, 0), (0, 1), (1, 1), (1, -1)]:
        print(scenario, run(scenario))
