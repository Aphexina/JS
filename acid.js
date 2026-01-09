setCps(140/60/4)
$: s("sbd!4")._scope().duck("2:3:4").duckattack(.2).duckdepth(.6)
//bas gurl
$bass: n(irand(20).sub(9).seg(16)).scale("c:minor")
.rib(44,1)
 .distort("2.2:.3")
.s("sawtooth").lpf(200).lpenv(slider(3.656,0,8))
  .lpq(14).orbit(4)._pianoroll()
