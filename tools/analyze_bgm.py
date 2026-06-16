# -*- coding: utf-8 -*-
import numpy as np, scipy.io.wavfile as wav, os, glob

def analyze(path):
    sr, x = wav.read(path)
    x = x.astype(np.float64)
    if x.ndim > 1:
        x = x.mean(1)
    x = x / (np.max(np.abs(x)) + 1e-9)
    hop, win = 512, 1024
    n = 1 + (len(x) - win) // hop
    rms = np.array([np.sqrt(np.mean(x[i*hop:i*hop+win]**2)) for i in range(n)])
    freqs = np.fft.rfftfreq(win, 1/sr)
    cents = []
    for i in range(n):
        seg = x[i*hop:i*hop+win] * np.hanning(win)
        S = np.abs(np.fft.rfft(seg)) + 1e-9
        cents.append((freqs * S).sum() / S.sum())
    cent = float(np.mean(cents))
    onset = np.diff(rms); onset[onset < 0] = 0
    onset = onset - onset.mean()
    ac = np.correlate(onset, onset, 'full')[len(onset)-1:]
    fps = sr / hop
    lo, hi = int(fps*60/200), int(fps*60/55)
    lag = np.argmax(ac[lo:hi]) + lo
    bpm = 60 * fps / lag
    return bpm, cent, float(rms.mean()), float(rms.std())

for p in sorted(glob.glob('tools/_wav/*.wav')):
    bpm, cent, loud, dyn = analyze(p)
    name = os.path.basename(p)[:-4]
    print(f"{name:16s}  bpm={bpm:5.1f}  brightness={cent:6.0f}Hz  loud={loud:.3f}  dynamics={dyn:.3f}")
