/* موسوعة معادلات إيلان — مختبر الدوران والتروس: الحدّافة والثقل النازل، العدّاد الضوئي، التروس والدراجات، الطرد المركزي، التوربينات */
EQ.syms(`
rlm|m|الكتلة النازلة|falling mass|kg|0.1
rlr|r|نصف قطر بكرة الخيط|spool radius|m|0.014
rltau|τ|العزم|torque|N·m|0.0137
rlI|I|عزم القصور الذاتي|moment of inertia|kg·m²|0.004
rlal|α|التسارع الزاوي|angular acceleration|rad/s²|3.43
rlt|t|زمن نزول الثقل|time for the mass to fall|s|4.6
rlh|h|مسافة نزول الثقل|distance the mass falls|m|0.5
rln|n|عدد مرات قطع الشعاع|beam interruptions counted||50
rltt|t|زمن العدّ|counting time|s|10
rlrpm|rpm|لفة في الدقيقة|revolutions per minute|rpm|300
rlN1|N₁|أسنان ترس الإدخال|teeth on the input gear||12
rlN2|N₂|أسنان ترس الإخراج|teeth on the output gear||36
rlt1|τ₁|عزم الإدخال|input torque|N·m|2
rlt2|τ₂|عزم الإخراج|output torque|N·m|6
rlrw|r|نصف قطر عجلة الدراجة|bicycle wheel radius|m|0.34
rlcad|cad|سرعة التبديل|pedalling cadence|rpm|80
rlNf|N_f|أسنان الترس الأمامي|front chainring teeth||44
rlNr|N_r|أسنان الترس الخلفي|rear sprocket teeth||16
rlv|v|السرعة|speed|m/s|7.8
rlR|r|نصف قطر الدوران|radius of rotation|m|0.25
rlspin|rpm|سرعة الدوران|spin speed|rpm|1200
rlRCF|RCF|قوة الطرد النسبية|relative centrifugal force|g|403
rlw0|ω₀|السرعة الزاوية الابتدائية|starting angular speed|rad/s|30
rlts|t|زمن التوقف|time to stop|s|60
rltf|τ_f|عزم الاحتكاك|friction torque|N·m|0.002
rlRb|R|طول شفرة التوربين|turbine blade length|m|40
rlwt|ω|سرعة دوران التوربين|turbine angular speed|rad/s|1.6
rlvw|v|سرعة الرياح|wind speed|m/s|10
rlTSR|λ|نسبة سرعة الطرف|tip-speed ratio||6.4
rlvc|v|سرعة السيارة|car speed|m/s|27.8
rlrc|r|نصف قطر الكفر|tyre radius|m|0.32
rlg|g|تسارع الجاذبية|gravity|m/s²|9.8
rlay|a|تسارع اليويو|yo-yo acceleration|m/s²|1.63
rlIy|I|عزم قصور اليويو|yo-yo moment of inertia|kg·m²|0.00003
rlmy|m|كتلة اليويو|yo-yo mass|kg|0.06
rlry|r|نصف قطر محور اليويو|yo-yo axle radius|m|0.01
rlth|θ|زاوية المنحدر|ramp angle|°|10
rlab|a|تسارع الكرة المتدحرجة|rolling ball acceleration|m/s²|1.22
rlN3|N₃|أسنان الترس الثالث|teeth on the third gear||10
rlN4|N₄|أسنان الترس الرابع|teeth on the fourth gear||40
rlnin|n_in|سرعة المحرك|motor speed|rpm|1200
rlnout|n_out|سرعة الإخراج|output speed|rpm|100
`);

EQ.add('rlb',`
العزم من الثقل النازل|Torque from a falling mass|τ = m g r|rltau|rlm*g*rlr|rlm g rlr|الثقل يسحب الخيط الملفوف على البكرة فيدير العجلة.|The mass pulls the wound string and turns the wheel.
التسارع الزاوي للحدّافة|Angular acceleration of the flywheel|α = m g r / (I + m r²)|rlal|rlm*g*rlr/(rlI+rlm*rlr*rlr)|rlm g rlr rlI|كل ما ثقلت الحدّافة بطأ تسارعها.|The heavier the flywheel, the slower it speeds up.
عزم القصور من تجربة الثقل النازل|Moment of inertia from the falling-mass experiment|I = m r² (g t² / (2h) − 1)|rlI|rlm*rlr*rlr*(g*rlt*rlt/(2*rlh)-1)|rlm rlr g rlt rlh|نوقّت نزول الثقل نص متر ونحسب I بدون ما نفك العجلة.|Time the mass falling half a metre to find I without taking the wheel apart.
اللفات في الدقيقة من العدّاد الضوئي|Revolutions per minute from an optical counter|rpm = 60 n / t|rlrpm|60*rln/rltt|rln rltt|العلم الأحمر يقطع الشعاع مرة كل لفة.|The red flag breaks the beam once per turn.
العزم عبر التروس|Torque through a gear pair|τ₂ = τ₁ N₂ / N₁|rlt2|rlt1*rlN2/rlN1|rlt1 rlN2 rlN1|الترس الكبير أبطأ لكنه أقوى.|The big gear turns slower but harder.
سرعة الدراجة من التبديل والتروس|Bicycle speed from cadence and gears|v = 2π r × (cad/60) × N_f / N_r|rlv|2*PI*rlrw*rlcad/60*rlNf/rlNr|rlrw rlcad rlNf rlNr|الترس الخلفي الصغير يعطي سرعة أعلى بنفس التبديل.|A smaller rear sprocket gives more speed for the same pedalling.
قوة الطرد في الغسالة أو جهاز الطرد|Spin force in a washing machine or centrifuge|RCF = r (2π rpm / 60)² / g|rlRCF|rlR*pow(2*PI*rlspin/60,2)/g|rlR rlspin g|الغسالة على 1200 لفة تعصر الملابس بقوة 400 ضعف الجاذبية.|At 1,200 rpm a washer presses clothes with 400 times gravity.
عزم الاحتكاك من زمن التوقف|Friction torque from the time to stop|τ_f = I ω₀ / t|rltf|rlI*rlw0/rlts|rlI rlw0 rlts|نترك العجلة تدور لحالها ونوقّت لين توقف.|Let the wheel coast and time it until it stops.
نسبة سرعة طرف التوربين|Wind-turbine tip-speed ratio|λ = ω R / v|rlTSR|rlwt*rlRb/rlvw|rlwt rlRb rlvw|أطراف الشفرات تمشي أسرع من الرياح بست مرات تقريبًا.|The blade tips move about six times faster than the wind.
لفات الكفر في الدقيقة|Tyre revolutions per minute|rpm = 60 v / (2π r)|rlrpm|60*rlvc/(2*PI*rlrc)|rlvc rlrc|على 100 كم/س يلف الكفر قرابة 830 لفة في الدقيقة.|At 100 km/h a tyre spins about 830 times a minute.
تسارع اليويو|Yo-yo acceleration|a = g / (1 + I / (m r²))|rlay|g/(1+rlIy/(rlmy*rlry*rlry))|g rlIy rlmy rlry|اليويو ينزل أبطأ بكثير من السقوط الحر لأنه يدور.|A yo-yo falls much slower than free fall because it spins.
تسارع كرة تتدحرج على منحدر|Acceleration of a ball rolling down a ramp|a = (5/7) g sin θ|rlab|5/7*g*sin(rad(rlth))|g rlth|جزء من الطاقة يروح للدوران فتتسارع أقل من الانزلاق.|Part of the energy goes into spinning, so it speeds up less than sliding.
قطار تروس بمرحلتين|Two-stage gear train|n_out = n_in (N₁/N₂)(N₃/N₄)|rlnout|rlnin*rlN1/rlN2*rlN3/rlN4|rlnin rlN1 rlN2 rlN3 rlN4|هكذا تبطّئ الساعات والألعاب سرعة المحرك.|How clocks and toys slow a fast motor down.
`);
