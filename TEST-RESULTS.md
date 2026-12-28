# Verification results

## Automated tests

- `npm test`: PASS — 21 tests across 2 files.
- `npm run build`: PASS — TypeScript checks and Vite production bundling.
- All referenced built HTML assets exist locally and no external HTML asset references were found.
- Python reference: executed successfully (NumPy).

| Python experiment | Final training accuracy |
|---|---:|
| AND | 100% |
| OR | 100% |
| XOR | 50% at epoch 30 |

Deterministic TypeScript tests cover AND, OR, NAND, NOR convergence, XOR nonconvergence, weighted computation, activation, prediction, error and updates, deterministic initialization, invalid input, vertical/constant boundary, replay safety, reset, custom data, and epoch metrics.

## Not verified

An interactive browser preview was attempted but the local Chromium executable was unavailable and the cloud browser could not connect to the local Vite preview. Therefore visual layout, browser console output, complete browser network activity, and actual screenshots have not yet been verified. Use `npm run preview` in a local browser to verify these items. No claim of GitHub Pages deployment is made: the repository must be created and the workflow run under your GitHub account.
