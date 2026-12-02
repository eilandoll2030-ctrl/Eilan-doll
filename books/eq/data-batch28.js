/* موسوعة معادلات إيلان — مختبر المقذوفات والسقوط: قياس g بالمؤقّت، سرعة القاذف، الإطلاق من ارتفاع، التصوير المتقطع، القفز */
EQ.syms(`
pjh|h|ارتفاع السقوط|drop height|m|0.8
pjt|t|زمن السقوط على المؤقّت|fall time on the timer|s|0.404
pjg|g|تسارع الجاذبية المحسوب|calculated gravity|m/s²|9.8
pjR|R|المدى|range|m|1.2
pjH|h|ارتفاع فوهة القاذف عن الأرض|launcher height above the floor|m|1
pjv0|v₀|سرعة الإطلاق|launch speed|m/s|2.66
pjv|v|سرعة الإطلاق|launch speed|m/s|8
pjth|θ|زاوية الإطلاق|launch angle|°|30
pjRh|R|المدى من ارتفاع|range from a height|m|7.2
pjtf|t|زمن الطيران|time of flight|s|1.04
pjvi|v|سرعة الارتطام|impact speed|m/s|9.1
pjai|θ|زاوية الارتطام تحت الأفق|impact angle below horizontal|°|59
pjRt|R|المدى المطلوب|required range|m|4
pjal|θ|زاوية الإطلاق المطلوبة|launch angle needed|°|26.6
pjvn|v|السرعة اللازمة|speed needed|m/s|7
pjHR|H/R|نسبة أقصى ارتفاع للمدى||0.144
pjf|f|تردد الفلاش|strobe frequency|Hz|20
pjdd|Δd|فرق المسافتين المتتاليتين|difference between successive gaps|m|0.0245
pjvs|v_s|سرعة الصوت|speed of sound|m/s|343
pjhc|h|ارتفاع البئر أو الجرف|depth of the well or cliff|m|20
pjtt|t|الزمن حتى نسمع الصوت|time until the sound is heard|s|2.08
pjhj|h|ارتفاع القفزة|jump height|m|0.5
pjta|t|زمن البقاء في الهواء|hang time|s|0.64
pjm|m|الكتلة|mass|kg|0.06
pjKE|KE|الطاقة الحركية عند القمة|kinetic energy at the top|J|1.44
`);

EQ.add('pjb',`
قياس g بجهاز السقوط الحر|Measuring g with a free-fall timer|g = 2h / t²|pjg|2*pjh/(pjt*pjt)|pjh pjt|المغناطيس يفلت الكرة والمؤقّت يوقف لما تضرب اللوحة.|The magnet releases the ball and the timer stops when it hits the pad.
سرعة القاذف من رمية أفقية|Launcher speed from a horizontal shot|v₀ = R √(g / (2h))|pjv0|pjR*sqrt(g/(2*pjH))|pjR g pjH|نقيس وين تطيح الكرة على الرمل ونعرف سرعة النابض.|Measure where the ball lands in the sand to find the spring’s speed.
زمن الطيران من ارتفاع وبزاوية|Flight time from a height at an angle|t = (v sinθ + √(v² sin²θ + 2gh)) / g|pjtf|(pjv*sin(rad(pjth))+sqrt(pow(pjv*sin(rad(pjth)),2)+2*g*pjH))/g|pjv pjth g pjH|الكرة تاخذ وقت أطول لأنها تنزل مسافة زيادة.|The ball stays up longer because it has farther to fall.
المدى من ارتفاع وبزاوية|Range from a height at an angle|R = v cosθ (v sinθ + √(v² sin²θ + 2gh)) / g|pjRh|pjv*cos(rad(pjth))*(pjv*sin(rad(pjth))+sqrt(pow(pjv*sin(rad(pjth)),2)+2*g*pjH))/g|pjv pjth g pjH|من ارتفاع، أفضل زاوية تكون أقل من 45°.|From a height the best angle is below 45°.
سرعة الارتطام بالأرض|Speed when hitting the ground|v = √(v₀² + 2gh)|pjvi|sqrt(pjv*pjv+2*g*pjH)|pjv g pjH|ما تعتمد على الزاوية، بس على السرعة والارتفاع.|It does not depend on the angle, only on speed and height.
زاوية الارتطام لرمية أفقية|Impact angle for a horizontal launch|θ = atan(√(2gh) / v₀)|pjai|deg(atan(sqrt(2*g*pjH)/pjv0))|g pjH pjv0|كل ما قلت السرعة نزلت الكرة أقرب للعمودي.|The slower the launch, the steeper the landing.
الزاوية المطلوبة لمدى معيّن|Launch angle for a given range|θ = ½ asin(g R / v²)|pjal|deg(asin(g*pjRt/(pjvn*pjvn)))/2|g pjRt pjvn|فيه زاويتين تعطي نفس المدى: θ و 90° − θ.|Two angles give the same range: θ and 90° − θ.
أقل سرعة لمدى معيّن|Minimum speed for a given range|v = √(g R)|pjvn|sqrt(g*pjRt)|g pjRt|عند 45° نحتاج أقل سرعة.|At 45° the least speed is needed.
نسبة أقصى ارتفاع إلى المدى|Ratio of maximum height to range|H/R = tanθ / 4|pjHR|tan(rad(pjth))/4|pjth|عند 76° تقريبًا يتساوى الارتفاع والمدى.|At about 76° the height equals the range.
g من التصوير المتقطع|g from a strobe photograph|g = Δd f²|pjg|pjdd*pjf*pjf|pjdd pjf|المسافة بين الصور تزيد بنفس المقدار كل مرة.|The gaps between images grow by the same amount each time.
عمق البئر من صوت الحجر|Hearing a stone dropped into a well|t = √(2h/g) + h / v_s|pjtt|sqrt(2*pjhc/g)+pjhc/pjvs|pjhc g pjvs|الصوت ياخذ وقت عشان يطلع لنا من تحت.|The sound takes time to climb back up.
زمن البقاء في الهواء عند القفز|Hang time of a jump|t = 2 √(2h / g)|pjta|2*sqrt(2*pjhj/g)|pjhj g|حتى أفضل لاعبي السلة ما يبقون في الهواء أكثر من ثانية تقريبًا.|Even the best basketball players stay up about a second at most.
الطاقة الحركية عند القمة|Kinetic energy at the top of the path|KE = ½ m (v cosθ)²|pjKE|0.5*pjm*pow(pjv*cos(rad(pjth)),2)|pjm pjv pjth|عند القمة تبقى السرعة الأفقية بس.|At the top only the horizontal speed remains.
`);
