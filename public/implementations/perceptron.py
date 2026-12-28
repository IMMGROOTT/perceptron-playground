"""Practical 01: single-layer perceptron learning from scratch (NumPy)."""
import numpy as np

def train(X, y, eta=0.1, max_epochs=100):
    """Train online, then evaluate the full dataset after each epoch."""
    w = np.zeros(X.shape[1], dtype=np.float32)
    b = np.float32(0)
    for epoch in range(1, max_epochs + 1):
        mistakes = 0
        for x, target in zip(X, y):
            prediction = int(np.dot(w, x) + b >= 0)
            error = int(target) - prediction
            mistakes += int(error != 0)
            w += eta * error * x
            b = np.float32(b + eta * error)
        predicted = (X @ w + b >= 0).astype(int)
        accuracy = np.mean(predicted == y)
        print(f"Epoch {epoch}: mistakes={mistakes}, accuracy={accuracy:.1%}")
        if accuracy == 1:
            break
    return w, b, predicted

if __name__ == "__main__":
    X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], dtype=np.float32)
    for name, targets in {
        "AND": [0, 0, 0, 1], "OR": [0, 1, 1, 1],
        "XOR": [0, 1, 1, 0]
    }.items():
        print(f"\n{name}")
        w, b, pred = train(X, np.array(targets), max_epochs=30)
        print("Weights:", w, "Bias:", b, "Predictions:", pred)
        print("Final accuracy:", np.mean(pred == targets))
