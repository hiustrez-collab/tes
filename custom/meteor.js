// A meteor in the sky, drawn over the picture: "has": [{ "thing": "meteor", "mode": "fall" }].
// mode "fall" drops it toward the town; "launch" sends it back up (the trampoline shot).
export default {
  kind: 'screen',
  draw(ctx, { W, H, te, mode = 'fall' }) {
    const s = W / 1080, t = Math.max(0, te)
    const fall = mode !== 'launch'
    const x = W * 0.6
    const y = fall ? H * (0.1 + Math.min(1, t / 1.3) * 0.42) : H * (0.52 - Math.min(1, t / 0.9) * 0.5)
    const r = 62 * s
    const dir = fall ? 1 : -1
    const glow = ctx.createRadialGradient(x, y, r * 0.2, x, y, r * 3.4)
    glow.addColorStop(0, 'rgba(255,220,120,0.95)')
    glow.addColorStop(0.45, 'rgba(255,140,40,0.55)')
    glow.addColorStop(1, 'rgba(255,80,0,0)')
    ctx.fillStyle = glow
    ctx.beginPath(); ctx.arc(x, y, r * 3.4, 0, Math.PI * 2); ctx.fill()
    ctx.fillStyle = 'rgba(255,150,40,0.85)'
    ctx.beginPath()
    ctx.moveTo(x - r * 0.9, y + dir * r * 0.1)
    ctx.lineTo(x + r * 0.9, y + dir * r * 0.1)
    ctx.lineTo(x + r * 2.6, y - dir * r * 5.5)
    ctx.lineTo(x - r * 2.6, y - dir * r * 5.5)
    ctx.closePath(); ctx.fill()
    ctx.fillStyle = 'rgba(255,235,150,0.9)'
    ctx.beginPath()
    ctx.moveTo(x - r * 0.45, y + dir * r * 0.1)
    ctx.lineTo(x + r * 0.45, y + dir * r * 0.1)
    ctx.lineTo(x + r * 1.1, y - dir * r * 3.6)
    ctx.lineTo(x - r * 1.1, y - dir * r * 3.6)
    ctx.closePath(); ctx.fill()
    ctx.fillStyle = '#4a3a30'
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill()
    ctx.fillStyle = '#6b5443'
    for (const [dx, dy, rr] of [[-0.35, -0.2, 0.28], [0.3, 0.15, 0.2], [0.05, 0.45, 0.16], [-0.15, 0.4, 0.12]]) {
      ctx.beginPath(); ctx.arc(x + dx * r, y + dy * r, rr * r, 0, Math.PI * 2); ctx.fill()
    }
    ctx.strokeStyle = 'rgba(255,210,140,0.8)'
    ctx.lineWidth = 5 * s
    ctx.beginPath(); ctx.arc(x, y, r * 0.98, Math.PI * 1.05, Math.PI * 1.75); ctx.stroke()
  },
}
