"""Export the actual shear-layer FMMT intermediates; no browser-side inference.
Usage: python scripts/export_validation_story.py /path/to/ChaoanLi/FMMT
Requires numpy/scipy. Source commit is recorded and all seven tests must match
our saved CSV before writing. Uses the public implementation's exact conditional
standardization and studentized p-value, not an illustrative FFT approximation.
"""
import csv
import json
import subprocess
import sys
from pathlib import Path
import numpy as np

source = Path(sys.argv[1]).resolve()
sys.path.insert(0, str(source))
import fmmt
from fmmt.krr import fit_krr
from fmmt.coefficients import coefficient_operator
from fmmt.basis import decay_weights, fourier_basis_matrix_1d, fourier_index_1d

root = Path(__file__).resolve().parents[1]
read = lambda name: np.loadtxt(root / 'data' / name, delimiter=',', skiprows=1)
physical, simulator = read('validation-observations.csv'), read('validation-simulator.csv')
surrogate = fit_krr(simulator[:, :1], simulator[:, 1], c_grid=[1e-10])
model = fmmt.fit(physical[:, :1], physical[:, 1], surrogate.predict, [(0., 1.5)])
result = model.test(subdomains=6)
x = np.linspace(0, 1.5, 301).reshape(-1, 1)
curve = [dict(x=float(a), model=float(b), discrepancy=float(c), density=float(d))
         for a,b,c,d in zip(x.ravel(), surrogate.predict(x), model.discrepancy(x), model.design_density(x))]
observations = [dict(x=float(a), y=float(b), model=float(c), residual=float(b-c))
                for (a,b),c in zip(physical, surrogate.predict(physical[:,:1]))]
domains = []
with open(root / 'data/validation-pvalues.csv') as f:
    saved = list(csv.DictReader(f))[:7]
for i, r in enumerate([result.global_test, *result.subdomain_tests]):
    assert abs(r.p_value - float(saved[i]['p_value'])) < 1e-7, 'Saved result changed; review before export'
    assert abs(r.statistic - float(saved[i]['statistic'])) < 1e-6
    bounds = model.scaling.box_to_unit(r.bounds)
    B, frequencies = coefficient_operator(model.U, model.unit_density, bounds, 5, model.y_fit.nu, model.y_fit.phi)
    values = B @ model.alpha_residual
    sds = model.sigma_hat * np.linalg.norm(B @ model.inverse, axis=1)
    rho = decay_weights(frequencies, .7)
    # Basis and integrand use the SAME unit-domain coordinates as coefficient_operator.
    grid = np.linspace(*bounds[0], 121)
    basis = fourier_basis_matrix_1d(grid, 11, bounds[0])
    physical_grid = model.scaling.from_unit(grid.reshape(-1,1))
    weighted = model.discrepancy(physical_grid) * np.sqrt(model.unit_density(grid.reshape(-1,1)))
    coefficients = []
    for j in range(11):
        k, kind = fourier_index_1d(j)
        coefficients.append(dict(frequency=k, kind=kind, value=float(values[j]), sd=float(sds[j]),
                                 rho=float(rho[j]), score=float(rho[j]*abs(values[j])/sds[j]),
                                 basis=[dict(x=round(float(a),8),h=round(float(b),8),integrand=round(float(c),8))
                                        for a,b,c in zip(physical_grid.ravel(), basis[j], weighted*basis[j])]))
    lo, hi = r.bounds[0]
    count = int(np.sum((physical[:,0] >= lo) & ((physical[:,0] <= hi) if hi == 1.5 else (physical[:,0] < hi))))
    domains.append(dict(low=lo, high=hi, count=count, statistic=r.statistic, p=r.p_value,
                        adjustedP=r.adjusted_p_value, reject=r.reject, coefficients=coefficients))
data = dict(observations=observations, simulator=[dict(x=float(a),y=float(b)) for a,b in simulator],
            curve=curve, domains=domains,
            provenance=dict(source='https://github.com/ChaoanLi/FMMT',
                            commit=subprocess.check_output(['git','-C',str(source),'rev-parse','HEAD'],text=True).strip(),
                            paper='https://arxiv.org/html/2604.17144v2', exported='2026-11-23',
                            c=model.c, sigma=model.sigma_hat, kMax=5, ell=.7,
                            coordinateSystem='FMMT unit-domain basis; x labels shown in original Mach coordinates',
                            plotPrecision='Basis and integrand plot samples rounded to 8 decimals; all test quantities retain full precision.',
                            note='Computed intermediates; all seven tests verified against saved validation-pvalues.csv.'))
(root / 'data/validation-story.json').write_text(json.dumps(data, separators=(',',':'), allow_nan=False)+'\n')
print('Exported 32 observations, 301 curve points and 7 x 11 coefficient records. All saved tests matched.')
