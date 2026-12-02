"""Original background music for the game explainer videos — synthesized from scratch with numpy (no samples,
no borrowed melodies, so no copyright issues). Each game gets a style (tempo, scale, groove, instruments) and its
own hook, made from a seed so every game sounds different.

    music.make(path, seconds, game)
"""
import wave, zlib
import numpy as np

SR = 44100
n2f = lambda m: 440.0 * 2 ** ((m - 69) / 12)

# scales as semitone offsets
MAJ = [0, 2, 4, 5, 7, 9, 11]
MIN = [0, 2, 3, 5, 7, 8, 10]
HIJAZ = [0, 1, 4, 5, 7, 8, 10]          # maqam hijaz flavour (spy / khaleeji)
PENTA = [0, 2, 4, 7, 9]

# 16-step patterns: x = hit, o = soft hit
STYLES = {
    # bright party pop with claps and a bouncy pluck hook
    "party": dict(bpm=118, root=48, scale=MAJ, prog=[0, 5, 3, 4], lead="pluck", bass="pop", pad=.5,
                  kick="x...x...x...x...", clap="....x.......x...", hat="..x...x...x...x.", doum="", tak="...x......x...o.", swing=0),
    # khaleeji groove: darbuka doum/tak + handclaps, hijaz lead
    "khaleeji": dict(bpm=104, root=50, scale=HIJAZ, prog=[0, 0, 6, 0], lead="oud", bass="doum", pad=.35,
                     kick="x.....x...x.....", clap="....x..x....x...", hat="", doum="x.....x...x.....", tak="..x.x..x.xx..x.x", swing=.12),
    # spy mystery: minor walking bass, snaps, staccato hijaz motif
    "spy": dict(bpm=108, root=50, scale=HIJAZ, prog=[0, 0, 5, 4], lead="stab", bass="walk", pad=.25,
                kick="x.......x.......", clap="....x.......x...", hat="x.x.x.x.x.x.x.x.", doum="", tak="......x.......x.", swing=.08),
    # thinking / quiz: upbeat but light, marimba-ish lead
    "brain": dict(bpm=124, root=53, scale=MAJ, prog=[0, 3, 5, 4], lead="mallet", bass="pop", pad=.4,
                  kick="x...x...x...x...", clap="....x.......x...", hat="x.xxx.xxx.xxx.xx", doum="", tak="", swing=0),
    # arcade: chiptune square lead and bass
    "arcade": dict(bpm=132, root=52, scale=PENTA, prog=[0, 5, 3, 4], lead="square", bass="chip", pad=0,
                   kick="x...x...x...x...", clap="....x.......x...", hat="..x...x...x...x.", doum="", tak="", swing=0),
    # warm & romantic: slow, soft keys, gentle groove
    "love": dict(bpm=86, root=53, scale=MAJ, prog=[0, 5, 3, 4], lead="keys", bass="soft", pad=.8,
                 kick="x.......x.x.....", clap="....o.......o...", hat="..o...o...o...o.", doum="", tak="", swing=.1),
}
GAME_STYLE = {"guess": "brain", "couples": "love", "qulha": "khaleeji", "jasoos": "spy", "meenfina": "party",
              "lawkunt": "khaleeji", "jawib": "brain", "memory": "arcade", "xo": "arcade", "catch": "arcade",
              "snake": "arcade", "rasm": "party", "lahad": "khaleeji", "family": "party", "bahar": "love", "mashaer": "love", "nisf": "brain"}


def env(n, a, d):
    t = np.arange(n) / SR
    return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / max(d, 1e-4))


def tone(f, dur, harm, a=.005, d=.3, vib=0.0):
    n = int(dur * SR); t = np.arange(n) / SR
    ph = 2 * np.pi * f * t + (vib * np.sin(2 * np.pi * 5.5 * t) if vib else 0)
    w = sum(h * np.sin((k + 1) * ph) for k, h in enumerate(harm))
    return w * env(n, a, d)


def noise(n, rng, hp=True):
    x = rng.standard_normal(n)
    return np.diff(x, prepend=0) if hp else x


INST = {
    "pluck": lambda f, d: tone(f, d, [1, .5, .25, .12, .06], .003, .22),
    "oud": lambda f, d: tone(f, d, [1, .7, .45, .3, .2, .1], .002, .35, vib=.004),
    "stab": lambda f, d: tone(f, d, [1, .55, .35, .2], .004, .11),
    "mallet": lambda f, d: tone(f, d, [1, 0, .35, 0, .1], .002, .18),
    "square": lambda f, d: tone(f, d, [1, 0, 1 / 3, 0, 1 / 5, 0, 1 / 7], .002, .16) * .6,
    "keys": lambda f, d: tone(f, d, [1, .4, .15, .05], .01, .6),
}


def make(path, dur, game):
    st = STYLES[GAME_STYLE.get(game, "party")]
    rng = np.random.default_rng(zlib.crc32(game.encode()))
    N = int(SR * dur) + SR; L = np.zeros(N); R = np.zeros(N)
    beat = 60 / st["bpm"]; step = beat / 4; bar = beat * 4
    sc, root = st["scale"], st["root"]

    def deg(d, octv=0):  # scale degree → midi
        return root + 12 * (octv + d // len(sc)) + sc[d % len(sc)]

    def put(sig, t0, gain=1.0, pan=0.0):
        i = int(t0 * SR)
        if i >= N or i < 0: return
        s = sig[:N - i] * gain
        L[i:i + len(s)] += s * (1 - pan) ; R[i:i + len(s)] += s * (1 + pan)

    # one-shot drums
    n = int(.4 * SR); tt = np.arange(n) / SR
    KICK = np.sin(2 * np.pi * np.cumsum(45 + 90 * np.exp(-tt * 28)) / SR) * np.exp(-tt * 9)
    n = int(.3 * SR); tt = np.arange(n) / SR
    DOUM = (np.sin(2 * np.pi * np.cumsum(62 + 40 * np.exp(-tt * 20)) / SR) * np.exp(-tt * 10) + .1 * noise(n, rng) * np.exp(-tt * 40))
    n = int(.08 * SR); tt = np.arange(n) / SR
    TAK = (.5 * noise(n, rng) + np.sin(2 * np.pi * 380 * tt)) * np.exp(-tt * 70)
    n = int(.05 * SR); HAT = noise(n, rng) * np.exp(-np.arange(n) / SR * 90) * .5
    n = int(.22 * SR); tt = np.arange(n) / SR
    CLAP = noise(n, rng, False) * (np.exp(-tt * 30) + .6 * np.exp(-np.maximum(0, tt - .012) * 60) * (tt > .012) + .4 * np.exp(-np.maximum(0, tt - .024) * 50) * (tt > .024))
    CLAP = np.diff(CLAP, prepend=0) * .8

    # hook: 2-bar motif of scale degrees, generated per game
    rhythm = [p for p in ["x.x.x...x.xx..x.", "x..x..x.x.x.x...", "x.xx..x...x.x.x.", "x...x.x.xx..x.x."][rng.integers(4)]]
    walk = [int(rng.integers(0, 5))]
    for _ in range(15): walk.append(int(np.clip(walk[-1] + rng.choice([-2, -1, 1, 1, 2, 0]), 0, 9)))
    hook = [(i, walk[i]) for i, c in enumerate(rhythm) if c == "x"]
    answer = [(i, max(0, d - 2 + (i % 3 == 0))) for i, d in hook]

    nbars = int(dur / bar) + 1
    for b in range(nbars):
        t0 = b * bar; ch = st["prog"][b % len(st["prog"])]
        intro = b < 1; outro = b >= nbars - 1
        # pad
        if st["pad"]:
            for k in (0, 2, 4):
                put(tone(n2f(deg(ch + k, 0)), bar + .4, [1, .25], .4, 1.6) * .05 * st["pad"], t0, pan=(k - 2) * .15)
        # chords stabs on off-beats (not in intro)
        if not intro:
            for s16 in (2, 6, 10, 14) if st["lead"] != "keys" else (0, 8):
                for k in (0, 2, 4):
                    put(INST["stab" if st["lead"] != "keys" else "keys"](n2f(deg(ch + k, 1)), .4) * .035, t0 + s16 * step, pan=.2)
        # bass
        bl = st["bass"]
        bpat = {"pop": [0, 3, 6, 8, 11, 14], "doum": [0, 6, 10], "walk": [0, 4, 8, 12], "chip": [0, 2, 4, 6, 8, 10, 12, 14], "soft": [0, 10]}[bl]
        for j, s16 in enumerate(bpat):
            d = ch + ([0, 2, 4, 5][j % 4] if bl == "walk" else (4 if (bl == "chip" and j % 2) else 0))
            f = n2f(deg(d, -2))
            harm = [1, .5, .33, .25, .2] if bl != "chip" else [1, 0, 1 / 3, 0, 1 / 5]
            put(tone(f, .5, harm, .004, .18 if bl != "soft" else .5) * .16 + tone(f / 2, .5, [1], .004, .2) * .1, t0 + s16 * step)
        # drums
        if not intro:
            sw = lambda s16: (st["swing"] * step if s16 % 2 else 0)
            for s16 in range(16):
                ts = t0 + s16 * step + sw(s16)
                for key, smp, g, pan in (("kick", KICK, .55, 0), ("clap", CLAP, .22, .05), ("hat", HAT, .1, -.25), ("doum", DOUM, .45, .1), ("tak", TAK, .18, -.15)):
                    p = st[key]
                    if p and p[s16] in "xo":
                        put(smp, ts, g * (1 if p[s16] == "x" else .45) * (.6 if outro else 1), pan)
        # lead hook (call / answer), from bar 2
        if b >= 1 and not outro:
            motif = hook if (b // 2) % 2 == 0 else answer
            if b % 2 == 0 or st["bpm"] < 100:
                for s16, d in motif:
                    put(INST[st["lead"]](n2f(deg(d + ch % 2, 1)), .5) * .11, t0 + s16 * step, pan=-.1)
                    put(INST[st["lead"]](n2f(deg(d + ch % 2, 1)), .5) * .03, t0 + s16 * step + 3 * step, pan=.35)  # echo
        # little riser into each 4-bar phrase
        if b % 4 == 3 and not outro:
            n = int(bar / 2 * SR); tt = np.arange(n) / SR
            put(noise(n, rng) * (tt / tt[-1]) ** 2 * .018, t0 + bar / 2)

    # light room reverb (FFT convolution with a short decaying-noise IR)
    irn = int(1.1 * SR); ir = rng.standard_normal(irn) * np.exp(-np.arange(irn) / SR * 5); ir[0] = 0
    def verb(x):
        m = 1 << int(np.ceil(np.log2(len(x) + irn)))
        y = np.fft.irfft(np.fft.rfft(x, m) * np.fft.rfft(ir, m), m)[:len(x)]
        return x + y * (.12 / (np.abs(ir).sum() ** .5 * 4))
    L, R = verb(L), verb(R)
    n = int(SR * dur); L, R = L[:n], R[:n]
    t = np.arange(n) / SR
    fade = np.clip(np.minimum(t / 1.2, (dur - t) / 2.5), 0, 1)
    out = np.stack([L, R], 1) * fade[:, None]
    out = np.tanh(out / (np.abs(out).max() + 1e-9) * 1.6) / np.tanh(1.6) * .55
    pcm = (out * 32767).astype("<i2")
    with wave.open(str(path), "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())


if __name__ == "__main__":
    import sys
    for g in sys.argv[1:]:
        make(f"/tmp/{g}.wav", 30, g); print("ok", g, GAME_STYLE.get(g))
