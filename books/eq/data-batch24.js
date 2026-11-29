/* موسوعة معادلات إيلان — مختبر الغازات: تجارب بويل وشارل، الإطارات والغوص، سرعات الجزيئات، الحرارة والمحركات */
EQ.syms(`
glP|P|الضغط|pressure|kPa|100
glV|V|الحجم|volume|L|2
glk|k|الثابت|constant|kPa·L|200
glT|T|درجة الحرارة المطلقة|absolute temperature|K|300
glkc|k|ثابت شارل|Charles constant|L/K|0.00667
glT1|T₁|الحرارة الأولى|first temperature|°C|20
glT2|T₂|الحرارة الثانية|second temperature|°C|80
glV1|V₁|الحجم الأول|first volume|mL|50
glV2|V₂|الحجم الثاني|second volume|mL|60.2
glT0|T₀|الصفر المطلق المستنتج|extrapolated absolute zero|°C|-267
glP0|P₀|الضغط الجوي|atmospheric pressure|kPa|101.3
glF|F|القوة على المكبس|force on the piston|N|50
glA|A|مساحة المكبس|piston area|m²|0.0005
glPg|P_g|ضغط المقياس|gauge pressure|kPa|230
glPa|P_abs|الضغط المطلق|absolute pressure|kPa|331.3
glpsi|psi|الضغط بالباوند لكل بوصة مربعة|pressure in psi|psi|35
glkpa|kPa|الضغط بالكيلوباسكال|pressure in kPa|kPa|241
gln|n|عدد المولات|amount of gas|mol|0.1
glNA|N_A|عدد أفوجادرو|Avogadro constant|1/mol|6.022e23
glN|N|عدد الجزيئات|number of molecules||6.022e22
glVm|V|الحجم المولي|gas volume|L|2.24
glkB|k_B|ثابت بولتزمان|Boltzmann constant|J/K|1.381e-23
glPpa|P|الضغط|pressure|Pa|101300
glnd|N/V|كثافة الجزيئات العددية|number density|1/m³|2.45e25
glVr|V|حجم الغرفة|room volume|m³|50
glM|M|الكتلة المولية|molar mass|kg/mol|0.029
glR|R|ثابت الغازات|gas constant|J/(mol·K)|8.314
glm|m|كتلة الغاز|mass of gas|kg|58.9
glPt|P_t|ضغط أسطوانة الغوص|scuba tank pressure|bar|200
glVt|V_t|حجم أسطوانة الغوص|scuba tank volume|L|12
glPd|P_d|الضغط على العمق|pressure at depth|bar|3
glq|q|استهلاك الغواص عند السطح|surface air consumption|L/min|20
gltd|t|زمن الغوص|dive time|min|40
glvav|v_avg|متوسط سرعة الجزيئات|mean molecular speed|m/s|468
glvp|v_p|السرعة الأكثر احتمالًا|most probable speed|m/s|415
glgam|γ|نسبة السعتين الحراريتين|heat-capacity ratio||1.4
glvs|v|سرعة الصوت في الغاز|speed of sound in the gas|m/s|347
gllam|λ|متوسط المسار الحر|mean free path|m|0.000000068
glz|z|تردد التصادم|collision frequency|1/s|6900000000
glM1|M₁|الكتلة المولية للغاز الأول|molar mass of the first gas|g/mol|2
glM2|M₂|الكتلة المولية للغاز الثاني|molar mass of the second gas|g/mol|32
gltr|t₂/t₁|نسبة زمني التسرب|ratio of effusion times||4
glna|n_a|مولات الغاز المطلوب|moles of the chosen gas|mol|0.21
glnt|n_tot|مجموع المولات|total moles|mol|1
glX|X|الكسر المولي|mole fraction||0.21
glPO|P_O₂|الضغط الجزئي للأكسجين|oxygen partial pressure|kPa|21.3
glMg|M|الكتلة المولية|molar mass|g/mol|44
glrho|ρ|كثافة الغاز|gas density|g/L|1.96
glCv|C_v|السعة المولية بحجم ثابت|molar heat capacity at constant volume|J/(mol·K)|20.8
glCp|C_p|السعة المولية بضغط ثابت|molar heat capacity at constant pressure|J/(mol·K)|29.1
glDT|ΔT|التغير في الحرارة|temperature change|K|50
glQ|Q|الحرارة|heat|J|104
glTa|T₁|الحرارة قبل الضغط|temperature before compression|K|300
glVa|V₁|الحجم قبل الضغط|volume before compression|L|1
glVb|V₂|الحجم بعد الضغط|volume after compression|L|0.05
glTb|T₂|الحرارة بعد الضغط|temperature after compression|K|994
glr|r|نسبة الانضغاط|compression ratio||10
gleta|η|الكفاءة|efficiency||0.6
glPt2|P_t|ضغط الإطار المطلوب|target tyre pressure|kPa|330
glPt1|P_t|ضغط الإطار الحالي|current tyre pressure|kPa|101.3
glVty|V|حجم الإطار|tyre volume|L|2
glVpu|V_p|حجم ضربة المنفاخ|pump stroke volume|L|0.1
glns|n|عدد ضربات المنفاخ|pump strokes||45
glro|ρ_out|كثافة الهواء خارج المنطاد|outside air density|kg/m³|1.2
glVh|V|حجم المنطاد|balloon volume|m³|2800
glTo|T_out|حرارة الهواء الخارجي|outside air temperature|K|293
glTi|T_in|حرارة الهواء داخل المنطاد|air temperature inside|K|373
glFL|F|قوة رفع المنطاد|balloon lift|N|7050
`);

EQ.add('glb',`
ثابت بويل من التجربة|Boyle’s constant from an experiment|k = P V|glk|glP*glV|glP glV|نضغط المكبس ونسجّل P وV؛ حاصل ضربهم يبقى ثابت.|Push the piston and record P and V; their product stays the same.
ثابت شارل من التجربة|Charles’s constant from an experiment|k = V / T|glkc|glV/glT|glV glT|نسخّن الغاز بضغط ثابت؛ الحجم والحرارة المطلقة يكبرون مع بعض.|Warm the gas at constant pressure; volume and absolute temperature rise together.
استنتاج الصفر المطلق|Finding absolute zero by extrapolation|T₀ = T₁ − V₁ (T₂ − T₁) / (V₂ − V₁)|glT0|glT1-glV1*(glT2-glT1)/(glV2-glV1)|glT1 glV1 glT2 glV2|نمد الخط لين يصير الحجم صفر؛ يطلع قريب من −273°م.|Extend the line to zero volume; it lands near −273 °C.
الضغط في محقنة مضغوطة|Pressure in a pushed syringe|P = P₀ + F / A / 1000|glP|glP0+glF/glA/1000|glP0 glF glA|50 نيوتن على مكبس صغير تضاعف الضغط.|50 N on a small piston doubles the pressure.
الضغط المطلق في الإطار|Absolute pressure in a tyre|P_abs = P_g + P₀|glPa|glPg+glP0|glPg glP0|عدّاد الإطار يقرأ الزيادة فوق الضغط الجوي.|A tyre gauge reads the pressure above the atmosphere.
تحويل psi إلى كيلوباسكال|psi to kilopascals|kPa = psi × 6.895|glkpa|glpsi*6.895|glpsi|35 psi المكتوبة على باب السيارة تساوي قرابة 241 كيلوباسكال.|The 35 psi on a car’s door sticker is about 241 kPa.
عدد الجزيئات من المولات|Number of molecules from moles|N = n N_A|glN|gln*glNA|gln glNA|عُشر مول فيه 60 ألف مليار مليار جزيء.|A tenth of a mole holds sixty thousand billion billion molecules.
الحجم المولي عند الظروف القياسية|Molar volume at STP|V = 22.4 n|glVm|22.4*gln|gln|كل مول غاز يشغل 22.4 لتر عند 0°م و1 جو.|One mole of any gas fills 22.4 L at 0 °C and 1 atm.
الحجم المولي في حرارة الغرفة|Molar volume at room temperature|V = 24.5 n|glVm|24.5*gln|gln|عند 25°م يصير المول 24.5 لتر.|At 25 °C a mole fills 24.5 L.
كثافة الجزيئات العددية|Number density of molecules|N/V = P / (k_B T)|glnd|glPpa/(glkB*glT)|glPpa glkB glT|في كل متر مكعب هواء قرابة 25 مليون مليار مليار جزيء.|Each cubic metre of air holds about 25 million billion billion molecules.
كتلة الهواء في غرفة|Mass of air in a room|m = P V M / (R T)|glm|glPpa*glVr*glM/(glR*glT)|glPpa glVr glM glR glT|غرفة 50 متر مكعب فيها قرابة 59 كيلو هواء.|A 50 m³ room holds about 59 kg of air.
زمن الهواء في أسطوانة الغوص|Air time from a scuba tank|t = P_t V_t / (P_d q)|gltd|glPt*glVt/(glPd*glq)|glPt glVt glPd glq|كل ما نزلنا أعمق يخلص الهواء أسرع.|The deeper you dive, the faster the air runs out.
متوسط سرعة الجزيئات|Mean molecular speed|v_avg = √(8 R T / (π M))|glvav|sqrt(8*glR*glT/(PI*glM))|glR glT glM|جزيئات الهواء تتحرك أسرع من الطائرة.|Air molecules move faster than an airliner.
السرعة الأكثر احتمالًا|Most probable molecular speed|v_p = √(2 R T / M)|glvp|sqrt(2*glR*glT/glM)|glR glT glM|قمة منحنى توزيع السرعات.|The peak of the speed distribution.
تردد تصادم الجزيئات|Molecular collision frequency|z = v_avg / λ|glz|glvav/gllam|glvav gllam|كل جزيء هواء يصطدم مليارات المرات في الثانية.|Each air molecule collides billions of times per second.
نسبة زمني التسرب|Ratio of effusion times|t₂/t₁ = √(M₂ / M₁)|gltr|sqrt(glM2/glM1)|glM2 glM1|الهيدروجين يتسرب أسرع من الأكسجين بأربع مرات.|Hydrogen leaks out four times faster than oxygen.
الضغط الجزئي للأكسجين|Partial pressure of oxygen|P_O₂ = X P|glPO|glX*glP0|glX glP0|على الجبال يقل فيصير التنفس أصعب.|It drops on mountains, making breathing harder.
كثافة الغاز عند الظروف القياسية|Gas density at STP|ρ = M / 22.4|glrho|glMg/22.4|glMg|ثاني أكسيد الكربون أثقل من الهواء فيتجمع تحت.|Carbon dioxide is heavier than air, so it settles low.
الحرارة بحجم ثابت|Heat at constant volume|Q = n C_v ΔT|glQ|gln*glCv*glDT|gln glCv glDT|كل الحرارة تروح لتسخين الغاز.|All the heat goes into warming the gas.
الحرارة بضغط ثابت|Heat at constant pressure|Q = n C_p ΔT|glQ|gln*glCp*glDT|gln glCp glDT|نحتاج حرارة أكثر لأن الغاز يتمدد ويبذل شغل.|More heat is needed because the gas expands and does work.
نسبة السعتين الحراريتين|Heat-capacity ratio|γ = C_p / C_v|glgam|glCp/glCv|glCp glCv|للهواء تقريبًا 1.4.|About 1.4 for air.
حرارة الضغط الكظمي|Temperature after adiabatic compression|T₂ = T₁ (V₁ / V₂)^(γ − 1)|glTb|glTa*pow(glVa/glVb,glgam-1)|glTa glVa glVb glgam|محرك الديزل يشعل الوقود بالضغط بدون شمعة.|A diesel engine ignites fuel by compression alone.
كفاءة دورة أوتو|Otto-cycle efficiency|η = 1 − 1 / r^(γ − 1)|gleta|1-1/pow(glr,glgam-1)|glr glgam|الكفاءة النظرية لمحرك البنزين.|The ideal efficiency of a petrol engine.
ضربات منفاخ الإطار|Pump strokes to inflate a tyre|n = (P_t − P₀) V / (P₀ V_p)|glns|(glPt2-glPt1)*glVty/(glPt1*glVpu)|glPt2 glPt1 glVty glVpu|كل ضربة تدخّل هواء بالضغط الجوي.|Each stroke pushes in air at atmospheric pressure.
رفع منطاد الهواء الحار|Lift of a hot-air balloon|F = ρ_out V g (1 − T_out / T_in)|glFL|glro*glVh*9.8*(1-glTo/glTi)|glro glVh glTo glTi|الهواء الساخن أخف فيرفع السلة والركاب.|Hot air is lighter, so it lifts the basket and riders.
`);
