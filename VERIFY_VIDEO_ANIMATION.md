# ‏🎬 Video Animation Verification Guide‏

‏כדי לוודא שהווידאו עובד בפרודקשן:‏

## ‏**Desktop Browser (Chrome/Safari/Firefox)**

1. **Navigate to:** https://tiliapp.vercel.app
2. **Open DevTools:** F12 → Console tab
3. **Scroll slowly through Hero section**
4. **Watch for:**
   - ✅ Console logs: `Hero scroll progress: 0.X scale: 1.0X`
   - ✅ Video should scale smoothly (gets slightly larger)
   - ✅ Text should fade slightly as you scroll down
   - ✅ Smooth motion (no jank)

## ‏**Expected Behavior**

| Action | Expected Result |
|--------|-----------------|
| Scroll into Hero | Nothing happens (entering) |
| Scroll down (Hero visible) | Video scales 1.02 → 1.09 smoothly |
| Scroll down (Hero exiting) | Text fades 1.0 → 0.85 opacity |
| Scroll fast | Smooth motion (60fps, no lag) |
| Hover over video (desktop) | Subtle parallax tilt follows cursor |

## ‏**Console Debug Output**

Watch for console logs like:
```
Hero scroll progress: 0.10 scale: 1.025
Hero scroll progress: 0.20 scale: 1.031
Hero scroll progress: 0.30 scale: 1.038
Hero scroll progress: 0.40 scale: 1.044
Hero scroll progress: 0.50 scale: 1.050
...
Hero scroll progress: 1.00 scale: 1.090
```

This confirms the scroll-linked animation is working.

## ‏**Mobile Testing**

1. Open on iOS Safari or Android Chrome
2. Scroll through Hero
3. Video should respond smoothly
4. Animation amplitude is halved (less dramatic)

## ‏**Troubleshooting**

**Problem:** Video not scaling / no animation  
**Solution:** Check F12 Console for errors. If no logs appear, scroll event not firing.

**Problem:** Animation is jittery / laggy  
**Solution:** This should not happen. Check if other heavy scripts are running.

**Problem:** Text not fading  
**Solution:** Text fade should be subtle (1.0 → 0.85). Look carefully.

---

**Last Updated:** December 8, 2024  
**Status:** Animation should now be working ✅  

‏