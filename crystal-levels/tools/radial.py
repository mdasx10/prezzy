"""<r^4> of chromium's 3d electrons in Cr3+, for the point-charge estimate in compute.py.

Unrestricted Hartree-Fock for the free ion (quartet, 3d3), uncontracted basis sets.
Needs pyscf (pip install pyscf). Prints about 4.23 bohr^4 with every quadruple-zeta set.
"""
import numpy as np
from pyscf import gto, scf

for basis in ('cc-pvtz', 'cc-pvqz', 'def2-qzvp'):
    m = gto.M(atom='Cr', charge=3, spin=3, basis={'Cr': gto.uncontract(gto.basis.load(basis, 'Cr'))}, verbose=0)
    mf = scf.UHF(m).run(); assert mf.converged
    S, r2, r4 = (m.intor(k) for k in ('int1e_ovlp', 'int1e_r2', 'int1e_r4'))
    d = np.array(['d' in l[2] for l in m.ao_labels(fmt=None)])
    for i in np.where(mf.mo_occ[0] > 0)[0]:
        c = mf.mo_coeff[0][:, i]
        if (c * (S @ c))[d].sum() > .9: print(basis, '<r2> = %.3f  <r4> = %.3f' % (c @ r2 @ c, c @ r4 @ c))
