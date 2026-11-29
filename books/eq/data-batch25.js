/* موسوعة معادلات إيلان — مختبر الموجات والصوت: تجربة ميلد، أنبوب الرنين، راسم الإشارة، الديسيبل، الموسيقى والرادار */
EQ.syms(`
wlm|m|كتلة الوتر|string mass|kg|0.0012
wlL|L|طول الوتر|string length|m|0.65
wlmu|μ|الكتلة لكل متر|mass per metre|kg/m|0.00185
wlmh|m|الكتلة المعلّقة|hanging mass|kg|0.5
wlF|F|شد الوتر|string tension|N|4.9
wln|n|رقم التوافقية|harmonic number||2
wlf|f|التردد|frequency|Hz|50
wllam|λ|الطول الموجي|wavelength|m|0.65
wlLt|L|طول عمود الهواء|air-column length|m|0.186
wld|d|قطر الأنبوب|tube diameter|m|0.03
wlv|v|سرعة الصوت|speed of sound|m/s|343
wlft|f|تردد الشوكة الرنانة|tuning-fork frequency|Hz|440
wlL1|L₁|طول الرنين الأول|first resonance length|m|0.186
wlL2|L₂|طول الرنين الثاني|second resonance length|m|0.576
wldiv|div|عدد المربعات على الشاشة|divisions on the screen||4
wltb|s/div|مقياس الزمن|time base|s/div|0.005
wlT|T|الزمن الدوري|period|s|0.02
wlvd|V/div|مقياس الجهد|volts per division|V/div|2
wlVp|V_p|جهد القمة|peak voltage|V|8
wldc|d|المسافة للجدار|distance to the wall|m|50
wlnc|n|عدد التصفيقات|number of claps||20
wltc|t|زمن التصفيقات|time for the claps|s|5.8
wlt|t|الزمن بين البرق والرعد|time between lightning and thunder|s|6
wldt|d|بُعد العاصفة|distance to the storm|m|2058
wlI1|I₁|الشدة عند المسافة الأولى|intensity at the first distance|W/m²|0.01
wlr1|r₁|المسافة الأولى|first distance|m|1
wlr2|r₂|المسافة الثانية|second distance|m|4
wlI2|I₂|الشدة عند المسافة الثانية|intensity at the second distance|W/m²|0.000625
wlL0|L₁|مستوى صوت مصدر واحد|level of one source|dB|70
wlns|n|عدد المصادر المتشابهة|number of identical sources||4
wlLn|L|المستوى الكلي|total level|dB|76
wlLa|L₁|مستوى المصدر الأول|level of the first source|dB|70
wlLb|L₂|مستوى المصدر الثاني|level of the second source|dB|65
wlp|p|ضغط الصوت|sound pressure|Pa|0.2
wlSPL|L|مستوى ضغط الصوت|sound pressure level|dB|80
wlLx|L|مستوى الضجيج|noise level|dB|94
wlTh|T|الزمن المسموح في اليوم|allowed time per day|h|1
wlf1|f₁|التردد الأول|first frequency|Hz|440
wlf2|f₂|التردد الثاني|second frequency|Hz|466.16
wlcent|c|الفرق بالسنت|difference in cents|¢|100
wlc|c|سرعة الضوء|speed of light|m/s|300000000
wlfr|f|تردد المحطة|station frequency|Hz|100000000
wllr|λ|طول موجة المحطة|station wavelength|m|3
wlvt|v|سرعة الصوت في أنسجة الجسم|speed of sound in body tissue|m/s|1540
wlfu|f|تردد الموجات فوق الصوتية|ultrasound frequency|Hz|5000000
wllu|λ|الطول الموجي داخل الجسم|wavelength in the body|m|0.000308
wlf0|f₀|تردد الرادار المُرسل|radar transmit frequency|Hz|24000000000
wldf|Δf|إزاحة التردد|frequency shift|Hz|4000
wlvr|v|سرعة السيارة|vehicle speed|m/s|25
wlLs|L|طول وتر الغيتار|guitar scale length|m|0.65
wlfret|n|رقم الدستان|fret number||12
wldfr|d|بعد الدستان عن الفرس العلوي|distance from the nut|m|0.325
`);

EQ.add('wlb',`
الكتلة لكل متر للوتر|Mass per metre of a string|μ = m / L|wlmu|wlm/wlL|wlm wlL|نوزن الوتر ونقسم على طوله.|Weigh the string and divide by its length.
الشد من الكتلة المعلّقة|Tension from a hanging mass|F = m g|wlF|wlmh*g|wlmh g|نص كيلو فوق البكرة يشد الوتر بقرابة 4.9 نيوتن.|Half a kilogram over the pulley pulls with about 4.9 N.
توافقيات الوتر من الشد|String harmonics from tension|f = (n / 2L) √(F / μ)|wlf|wln/(2*wlL)*sqrt(wlF/wlmu)|wln wlL wlF wlmu|تجربة ميلد: نزيد الأثقال فيرتفع التردد.|Melde’s experiment: add masses and the frequency rises.
الطول الموجي لتوافقية الوتر|Wavelength of a string harmonic|λ = 2L / n|wllam|2*wlL/wln|wlL wln|كل توافقية تضيف نص موجة على الوتر.|Each harmonic adds half a wavelength.
الشد اللازم لنغمة|Tension needed for a note|F = 4 L² f² μ|wlF|4*wlL*wlL*wlf*wlf*wlmu|wlL wlf wlmu|طريقة ضبط أوتار الآلات على النغمة الصحيحة.|How instrument strings are tuned to pitch.
سرعة الصوت من أنبوب الرنين|Speed of sound from a resonance tube|v = 4 f (L + 0.3 d)|wlv|4*wlft*(wlLt+0.3*wld)|wlft wlLt wld|نحرّك الأنبوب في الماء لين نسمع أعلى صوت.|Move the tube in water until the sound is loudest.
سرعة الصوت من رنينين متتاليين|Speed of sound from two resonances|v = 2 f (L₂ − L₁)|wlv|2*wlft*(wlL2-wlL1)|wlft wlL2 wlL1|الفرق بين الرنينين نص طول موجي، فيختفي تصحيح الطرف.|The gap is half a wavelength, so the end correction cancels.
الأنبوب المفتوح مع تصحيح الطرفين|Open pipe with end corrections|f = v / (2 (L + 0.6 d))|wlf|wlv/(2*(wlLt+0.6*wld))|wlv wlLt wld|الهواء يهتز شوي برّا الفتحتين.|The air vibrates a little beyond both ends.
الزمن الدوري من راسم الإشارة|Period from an oscilloscope|T = div × s/div|wlT|wldiv*wltb|wldiv wltb|نعدّ المربعات لموجة كاملة ونضرب بمقياس الزمن.|Count the squares for one full wave and multiply by the time base.
التردد من راسم الإشارة|Frequency from an oscilloscope|f = 1 / (div × s/div)|wlf|1/(wldiv*wltb)|wldiv wltb|4 مربعات على 5 ملّي ثانية تعطي 50 هرتز.|Four squares at 5 ms each gives 50 Hz.
جهد القمة من راسم الإشارة|Peak voltage from an oscilloscope|V_p = div × V/div|wlVp|wldiv*wlvd|wldiv wlvd|نعدّ المربعات من الخط الأوسط إلى القمة.|Count squares from the centre line to the peak.
سرعة الصوت بالتصفيق والصدى|Speed of sound by clapping with an echo|v = 2 d n / t|wlv|2*wldc*wlnc/wltc|wldc wlnc wltc|نصفّق بإيقاع يطابق رجوع الصدى من جدار بعيد.|Clap in step with the echo from a far wall.
بُعد العاصفة من الرعد|Distance to a storm from thunder|d = v t|wldt|wlv*wlt|wlv wlt|كل 3 ثواني تقريبًا = كيلومتر.|About every 3 seconds is one kilometre.
قانون التربيع العكسي للشدة|Inverse-square law for intensity|I₂ = I₁ (r₁ / r₂)²|wlI2|wlI1*pow(wlr1/wlr2,2)|wlI1 wlr1 wlr2|نبعد أربع مرات فتصير الشدة جزء من 16.|Four times farther gives one-sixteenth the intensity.
جمع مصادر صوت متشابهة|Adding identical sound sources|L = L₁ + 10 log n|wlLn|wlL0+10*log10(wlns)|wlL0 wlns|مضاعفة السماعات تزيد 3 ديسيبل بس.|Doubling the speakers adds only 3 dB.
جمع مصدرين مختلفين|Adding two different sound sources|L = 10 log(10^(L₁/10) + 10^(L₂/10))|wlLn|10*log10(pow(10,wlLa/10)+pow(10,wlLb/10))|wlLa wlLb|الصوت الأعلى يطغى على الأخف.|The louder source dominates.
مستوى ضغط الصوت|Sound pressure level|L = 20 log(p / 0.00002)|wlSPL|20*log10(wlp/0.00002)|wlp|0.00002 باسكال هي عتبة السمع.|0.00002 Pa is the threshold of hearing.
الزمن الآمن للتعرض للضجيج|Safe daily noise exposure|T = 8 / 2^((L − 85) / 3)|wlTh|8/pow(2,(wlLx-85)/3)|wlLx|معيار NIOSH: كل 3 ديسيبل زيادة تقسم الوقت الآمن على اثنين.|NIOSH guideline: every extra 3 dB halves the safe time.
الفرق بالسنت بين نغمتين|Interval in cents between two notes|c = 1200 log₂(f₂ / f₁)|wlcent|1200*log(wlf2/wlf1)/log(2)|wlf2 wlf1|نص التون = 100 سنت.|A semitone is 100 cents.
مكان الدستان على الغيتار|Fret position on a guitar|d = L (1 − 2^(−n/12))|wldfr|wlLs*(1-pow(2,-wlfret/12))|wlLs wlfret|الدستان 12 في نص الوتر بالضبط.|The 12th fret sits exactly halfway.
طول موجة محطة راديو|Wavelength of a radio station|λ = c / f|wllr|wlc/wlfr|wlc wlfr|محطة FM على 100 ميغاهرتز موجتها 3 أمتار.|An FM station at 100 MHz has 3 m waves.
الطول الموجي للموجات فوق الصوتية|Ultrasound wavelength in the body|λ = v / f|wllu|wlvt/wlfu|wlvt wlfu|كل ما زاد التردد صارت الصورة أوضح لكن أقل عمق.|Higher frequency gives a sharper image but less depth.
رادار السرعة بدوبلر|Doppler speed radar|v = c Δf / (2 f₀)|wlvr|wlc*wldf/(2*wlf0)|wlc wldf wlf0|رادار السرعة يحسب سرعة السيارة من تغيّر تردد الموجة اللي ترتد عنها.|Speed cameras read a car’s speed from the shift in the reflected wave.
`);
