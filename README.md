# Perceptron Playground

![Build and deploy](https://github.com/pixel-nandani/perceptron-playground/actions/workflows/deploy.yml/badge.svg)
[![Live demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-22d3ee)](https://pixel-nandani.github.io/perceptron-playground/)

**Practical 01 — Implementation of Perceptron Model**

An interactive university-level deep learning laboratory: inspect how a perceptron computes each prediction, calculates errors, and learns from a dataset. All computations run locally in a browser. No TensorFlow.js, ML libraries, backend, or external runtime APIs.

> The demo becomes available after the GitHub Pages deployment workflow succeeds.

## Aim

Implement and examine a single-layer perceptron from scratch, validate its learning rule on AND, OR, NAND, and NOR gates, and demonstrate why XOR cannot be solved by a linear separator.

## Features

- Animated Canvas neuron showing real inputs, weights, sum, threshold, output, and parameter updates.
- Seven mathematical trace phases, step/sample/epoch playback, and previous-step replay without model mutation.
- Configurable learning rate, initialization, maximum epochs, seeded shuffling, and input dimensions.
- Logic gates, reproducible linearly separable 2D samples, and editable custom datasets.
- Decision boundary with actual classification regions and misclassified point outlines; add custom points directly to the graph.
- Actual training accuracy, online mistakes, post-epoch errors, weight and bias history.
- KaTeX mathematical narration, inspector, theory notes, viva questions, Python reference implementation.
- Responsive dark/light themes, presentation mode, keyboard shortcuts, reduced-motion support.

## Technology

React 18 · TypeScript · Vite · Tailwind CSS · Zustand · React Router (hash routing) · KaTeX · native Canvas · Chart.js · Vitest

## Mathematical model

- Weighted sum: `z = Σ(wᵢ xᵢ) + b`
- Step: `ŷ = 1 if z ≥ 0; otherwise 0`
- Error: `e = y − ŷ`
- Weight update: `wᵢ ← wᵢ + η e xᵢ`
- Bias update: `b ← b + η e`

With zero initialization, learning rate 0.1, fixed sample order, and 100 epochs maximum, deterministic tests verify convergence on AND, OR, NAND, and NOR; XOR never reaches perfect accuracy.

## Architecture

```mermaid
flowchart LR
  Dataset --> Engine[TypeScript perceptron engine]
  Controls --> Store[Zustand simulation store]
  Engine --> Store
  Store --> Traces[Immutable value snapshots]
  Traces --> Canvas[Canvas neuron]
  Traces --> Math[KaTeX explanation]
  Store --> Boundary[Decision boundary]
  Store --> Charts[Chart.js training history]
```

The engine calculates all training operations independently of the rendering loop. Historical traces contain independent snapshots; the model commits only at the update phase.

## Run locally

Requires Node.js 22+.

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite (the configured base path is `/perceptron-playground/`).

```bash
npm test
npm run build
npm run preview
```

## Screenshot checklist

Open the built app and capture the initial playground, the converged AND experiment, XOR at its epoch limit, and the mobile layout. Browser screenshots could not be produced in the build environment because the available browser could not connect to the local preview. No illustrative screenshot is substituted for actual app output.

## Deploy to GitHub Pages

1. Create a new public repository named **perceptron-playground**, without an initial README.
2. From the extracted project root, execute:

```bash
git init
git add .
git commit -m "Build interactive perceptron laboratory"
git branch -M main
git remote add origin https://github.com/pixel-nandani/perceptron-playground.git
git push -u origin main
```

3. Open your repository **Settings → Pages**, and select **GitHub Actions** as the source.
4. Open the **Actions** tab and run **Deploy Perceptron Playground** if it did not already run.
5. Wait for the build and deploy jobs to succeed, then open the published URL:

`https://pixel-nandani.github.io/perceptron-playground/`

The included workflow installs pinned dependencies, runs tests, builds static files, and deploys `dist`. Hash routing avoids server-side route requirements. Bundled KaTeX fonts are served as static assets.

## Python reference implementation

```bash
pip install numpy
python public/implementations/perceptron.py
```

This reference runs AND, OR, and XOR with real training output, including final weights, bias, predictions, and accuracy.

## Educational use

Use Step mode for board demonstrations, Sample mode to inspect online learning, and Epoch mode to compare convergence. Use XOR to discuss linear separability and why multilayer neural networks are needed.

## License

MIT — see LICENSE.
