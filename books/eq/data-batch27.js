/* موسوعة معادلات إيلان — مختبر الحركة والقوى: البوابات الضوئية، شريط التوقيت، العربة والثقل، الفرملة والسلامة، القدرة على الطريق */
EQ.syms(`
dlL|L|عرض بطاقة العربة|flag width on the cart|m|0.05
dlt|t|زمن قطع الشعاع|time the beam is blocked|s|0.1
dlv|v|السرعة|speed|m/s|0.5
dlv1|v₁|السرعة عند البوابة الأولى|speed at the first gate|m/s|0.4
dlv2|v₂|السرعة عند البوابة الثانية|speed at the second gate|m/s|0.8
dld|d|المسافة بين البوابتين|distance between the gates|m|0.5
dlDt|Δt|الزمن بين البوابتين|time between the gates|s|0.8
dla|a|التسارع|acceleration|m/s²|0.48
dlai|a|تسارع العربة على الميل|cart acceleration down the slope|m/s²|0.854
dlnt|n|عدد الفراغات بين القراءتين|gaps between the two readings||20
dlth|θ|زاوية الميل|track angle|°|5
dlge|g|تسارع الجاذبية المحسوب|calculated gravity|m/s²|9.8
dlm1|m₁|كتلة العربة|cart mass|kg|0.5
dlm2|m₂|الكتلة المعلّقة|hanging mass|kg|0.05
dlmu|μ|معامل الاحتكاك|friction coefficient||0.02
dlT|T|شد الخيط|string tension|N|0.45
dlds|Δs|المسافة بين نقطتين على الشريط|distance between dots on the tape|m|0.02
dln|n|عدد الفراغات|number of gaps||5
dld0|d|مسافة سقوط المسطرة|distance the ruler falls|m|0.15
dltr|t|زمن رد الفعل|reaction time|s|0.175
dlvc|v|سرعة السيارة|car speed|m/s|25
dltc|t_r|زمن رد فعل السائق|driver reaction time|s|1
dlab|a|تباطؤ الفرامل|braking deceleration|m/s²|7
dlD|d|مسافة التوقف الكلية|total stopping distance|m|69.6
dldt|d|مسافة التفكير|thinking distance|m|25
dlm|m|الكتلة|mass|kg|70
dlda|d|مسافة الانضغاط|stopping distance of the body|m|0.3
dlF|F|متوسط القوة|average force|N|72900
dlKi|KE_i|الطاقة الحركية قبل|kinetic energy before|J|1
dlKf|KE_f|الطاقة الحركية بعد|kinetic energy after|J|0.5
dlpc|%|نسبة الطاقة الضائعة|percentage of energy lost|%|50
dlmb|m|كتلة الكرة|ball mass|kg|0.06
dlu|v₁|سرعة الكرة قبل الارتداد|speed before the bounce|m/s|20
dlw|v₂|سرعة الكرة بعد الارتداد|speed after the bounce|m/s|15
dldp|Δp|التغير في الزخم|change in momentum|kg·m/s|2.1
dlmd|ṁ|معدل خروج الغازات|mass flow of exhaust|kg/s|250
dlve|v_e|سرعة خروج الغازات|exhaust speed|m/s|3000
dlFt|F|قوة الدفع|thrust|N|750000
dlFd|F|القوة المعاكسة|opposing force|N|500
dlP|P|القدرة|power|W|12500
dlM|m|كتلة السيارة والراكب|mass of car and rider|kg|1500
dlang|θ|ميل الطريق|road slope|°|6
dlkmh|km/h|السرعة بالكيلومتر في الساعة|speed in km/h|km/h|120
dlms|v|السرعة بالمتر في الثانية|speed in m/s|m/s|33.3
dlCrr|C_rr|معامل مقاومة التدحرج|rolling-resistance coefficient||0.01
dlFr|F|مقاومة التدحرج|rolling resistance|N|147
dlva|v₁|سرعة الذهاب|outward speed|km/h|60
dlvb|v₂|سرعة الرجوع|return speed|km/h|40
dlvav|v|متوسط سرعة الرحلة|average speed for the trip|km/h|48
`);

EQ.add('dlb',`
السرعة من بوابة ضوئية|Speed from a light gate|v = L / t|dlv|dlL/dlt|dlL dlt|بطاقة 5 سم تقطع الشعاع عُشر ثانية = نص متر في الثانية.|A 5 cm flag blocking the beam for 0.1 s means 0.5 m/s.
التسارع من بوابتين والمسافة|Acceleration from two gates and their distance|a = (v₂² − v₁²) / (2d)|dla|(dlv2*dlv2-dlv1*dlv1)/(2*dld)|dlv2 dlv1 dld|ما نحتاج ساعة إيقاف، البوابات تكفي.|No stopwatch needed — the gates do it.
التسارع من بوابتين والزمن|Acceleration from two gates and the time|a = (v₂ − v₁) / Δt|dla|(dlv2-dlv1)/dlDt|dlv2 dlv1 dlDt|المؤقت يسجل الزمن بين البوابتين بدقة جزء من ألف ثانية.|The timer records the gap to a thousandth of a second.
قياس g من مسار مائل|Measuring g on a tilted track|g = a / sin θ|dlge|dlai/sin(rad(dlth))|dlai dlth|ميل بسيط يكفي عشان نقيس الجاذبية بدون ما نرمي شي.|A gentle slope is enough to measure gravity without dropping anything.
عربة وثقل مع الاحتكاك|Cart pulled by a hanging mass with friction|a = (m₂ − μ m₁) g / (m₁ + m₂)|dla|(dlm2-dlmu*dlm1)*g/(dlm1+dlm2)|dlm2 dlmu dlm1 g|الاحتكاك ياكل جزء من قوة الثقل.|Friction eats part of the hanging weight.
شد الخيط بين العربة والثقل|String tension between cart and hanging mass|T = m₁ m₂ g / (m₁ + m₂)|dlT|dlm1*dlm2*g/(dlm1+dlm2)|dlm1 dlm2 g|الشد أقل من وزن الثقل لأنه نازل يتسارع.|The tension is less than the hanging weight because it accelerates down.
السرعة من شريط التوقيت|Speed from ticker tape|v = Δs / (n × 0.02)|dlv|dlds/(dln*0.02)|dlds dln|المؤقت يحط نقطة كل 0.02 ثانية.|The timer prints a dot every 0.02 s.
التسارع من شريط التوقيت|Acceleration from ticker tape|a = (v₂ − v₁) / (n × 0.02)|dla|(dlv2-dlv1)/(dlnt*0.02)|dlv2 dlv1 dlnt|النقاط تتباعد كل ما زادت السرعة.|The dots spread out as the cart speeds up.
زمن رد الفعل بالمسطرة|Reaction time with a falling ruler|t = √(2d / g)|dltr|sqrt(2*dld0/g)|dld0 g|يمسك صاحبك المسطرة ويفلتها، وأنت تلقفها.|A friend drops a ruler and you catch it.
مسافة التفكير|Thinking distance|d = v t_r|dldt|dlvc*dltc|dlvc dltc|على 90 كم/س السيارة تمشي 25 متر قبل ما تدوس الفرامل.|At 90 km/h a car travels 25 m before the brakes go on.
قوة الوسادة الهوائية|Airbag stopping force|F = m v² / (2d)|dlF|dlm*dlvc*dlvc/(2*dlda)|dlm dlvc dlda|كل ما طالت مسافة التوقف قلت القوة على الجسم.|The longer the stopping distance, the smaller the force on the body.
نسبة الطاقة الضائعة في التصادم|Percentage of energy lost in a collision|% = (1 − KE_f / KE_i) × 100|dlpc|(1-dlKf/dlKi)*100|dlKf dlKi|تتحول لحرارة وصوت وتشوّه.|It turns into heat, sound and dents.
تغيّر زخم كرة ترتد|Momentum change of a bouncing ball|Δp = m (v₁ + v₂)|dldp|dlmb*(dlu+dlw)|dlmb dlu dlw|نجمع السرعتين لأن الاتجاه انعكس.|Add the speeds because the direction reverses.
القدرة بسرعة ثابتة|Power at constant speed|P = F v|dlP|dlFd*dlvc|dlFd dlvc|المحرك يعوّض مقاومة الهواء والطريق بس.|The engine only has to beat air and road resistance.
قدرة صعود طريق مائل|Power to climb a slope|P = m g v sin θ|dlP|dlM*g*dlvc*sin(rad(dlang))|dlM g dlvc dlang|ليش السيارة تبطّأ في طلعات الجبال.|Why cars slow down on mountain climbs.
تحويل كم/س إلى م/ث|km/h to m/s|v = km/h ÷ 3.6|dlms|dlkmh/3.6|dlkmh|120 كم/س = 33 متر كل ثانية.|120 km/h is 33 metres every second.
مقاومة التدحرج|Rolling resistance|F = C_rr m g|dlFr|dlCrr*dlM*g|dlCrr dlM g|الكفرات الناقصة هوا ترفع المقاومة وتستهلك بنزين أكثر.|Under-inflated tyres raise the resistance and burn more fuel.
`);
