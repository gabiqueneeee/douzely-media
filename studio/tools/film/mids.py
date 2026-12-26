"""picture between two drawings: follow the camera move first, then local movement, keep only what both directions agree on"""
import cv2, numpy as np
dis = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM); dis.setFinestScale(1); dis.setPatchSize(12); dis.setPatchStride(4); dis.setGradientDescentIterations(40); dis.setVariationalRefinementIterations(8)
G = {}
def grid(h, w):
    if (h, w) not in G: G[(h, w)] = np.meshgrid(np.arange(w, dtype=np.float32), np.arange(h, dtype=np.float32))
    return G[(h, w)]
def hom(a, b):
    o = cv2.SIFT_create(2500); ka, da = o.detectAndCompute(a, None); kb, db = o.detectAndCompute(b, None)
    if da is None or db is None or len(kb) < 2: return np.eye(3)
    m = [p[0] for p in cv2.BFMatcher().knnMatch(da, db, k=2) if len(p) == 2 and p[0].distance < .75 * p[1].distance]
    if len(m) < 30: return np.eye(3)
    H, _ = cv2.findHomography(np.float32([ka[i.queryIdx].pt for i in m]), np.float32([kb[i.trainIdx].pt for i in m]), cv2.RANSAC, 4); return np.eye(3) if H is None else H
def flow(a, b, H, X, Y):
    h, w = X.shape; f0 = cv2.perspectiveTransform(np.stack([X, Y], -1).reshape(-1, 1, 2), H).reshape(h, w, 2).astype(np.float32); b2 = cv2.remap(b, f0[..., 0], f0[..., 1], cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    r = dis.calc(a, b2, None); t = cv2.remap(f0, X + r[..., 0], Y + r[..., 1], cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE); return t - np.stack([X, Y], -1)
def tomid(f, X, Y):
    g = f
    for _ in range(4): g = cv2.remap(f, X - g[..., 0] / 2, Y - g[..., 1] / 2, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    return g
def mid(A, B):
    h, w = A.shape[:2]; X, Y = grid(h, w); a, b = (cv2.cvtColor(q, cv2.COLOR_BGR2GRAY) for q in (A, B)); H = hom(a, b); f, g = tomid(flow(a, b, H, X, Y), X, Y), tomid(flow(b, a, np.linalg.inv(H), X, Y), X, Y)
    W = lambda I, fl: cv2.remap(I, X - fl[..., 0] / 2, Y - fl[..., 1] / 2, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
    p, q = W(A, f), W(B, g); d = cv2.absdiff(p, q).max(2).astype(np.float32); c = np.hypot(*np.moveaxis(f + g, -1, 0)); off = lambda fl: ((X - fl[..., 0] / 2 < 0) | (X - fl[..., 0] / 2 > w - 1) | (Y - fl[..., 1] / 2 < 0) | (Y - fl[..., 1] / 2 > h - 1))
    oa, ob = off(f), off(g); wa = cv2.GaussianBlur(np.where(oa, 0, np.where(ob, 1, .5)).astype(np.float32), (0, 0), 2)[..., None]; r = p * wa + q.astype(np.float32) * (1 - wa); k = cv2.GaussianBlur(d, (0, 0), 2)
    bad = ((k > 13) | ((c > 5) & (k > 5))) & ~oa & ~ob; bad = cv2.morphologyEx(bad.astype(np.uint8) * 255, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)); s = cv2.resize(bad, (w // 4, h // 4), interpolation=cv2.INTER_AREA); s = cv2.dilate((s > 40).astype(np.uint8) * 255, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7, 7)))
    s = cv2.resize(cv2.GaussianBlur(s, (0, 0), 1.6), (w, h)).astype(np.float32)[..., None] / 255; return np.clip(r * (1 - s) + A.astype(np.float32) * s, 0, 255).astype(np.uint8)
