/* موسوعة معادلات إيلان — مختبر الكهرباء الساكنة: فان دي غراف، الشرارات، ميليكان، أنبوب الأشعة، قوى الشحنات */
EQ.syms(`
elq|q|الشحنة|charge|C|0.0000001
ele|e|شحنة الإلكترون|elementary charge|C|1.602e-19
eln|n|عدد الإلكترونات|number of electrons||6.24e11
elk|k|ثابت كولوم|Coulomb constant|N·m²/C²|8.99e9
ele0|ε₀|سماحية الفراغ|permittivity of free space|F/m|8.854e-12
elR|R|نصف قطر القبة|dome radius|m|0.1
elV|V|الجهد|voltage|V|200000
elEb|E_b|مجال انهيار الهواء|breakdown field of air|V/m|3000000
elsig|σ|كثافة الشحنة السطحية|surface charge density|C/m²|0.0000177
eld|d|طول الشرارة|spark length|m|0.0667
elC|C|السعة|capacitance|F|1.11e-11
elU|U|الطاقة المخزنة|stored energy|J|0.22
elE|E|المجال الكهربائي|electric field|V/m|2000000
elEp|E|المجال بين لوحي الانحراف|field between the deflecting plates|V/m|2000
elq1|q₁|الشحنة الأولى|first charge|C|0.000002
elq2|q₂|الشحنة الثانية|second charge|C|0.000008
elr|r|المسافة|distance|m|0.3
elkap|κ|ثابت العزل للوسط|dielectric constant of the medium||80
elF|F|القوة|force|N|0.0200
elr1|r₁|البعد عن الشحنة الأولى|distance from the first charge|m|0.1
elr2|r₂|البعد عن الشحنة الثانية|distance from the second charge|m|0.25
elq0|q|شحنة الاختبار|test charge|C|0.000001
eldd|d|المسافة بين الشحنتين|separation of the charges|m|0.3
elx|x|بعد نقطة الاتزان عن الشحنة الأولى|distance of the balance point from the first charge|m|0.1
elme|m|كتلة الإلكترون|electron mass|kg|9.109e-31
elL|L|طول اللوحين|plate length|m|0.05
elv|v|سرعة الإلكترون|electron speed|m/s|20000000
ely|y|انحراف الإلكترون|electron deflection|m|0.00055
elt|t|زمن العبور بين اللوحين|time between the plates|s|2.5e-9
elm|m|كتلة القطرة|droplet mass|kg|3.27e-15
elg|g|تسارع الجاذبية|gravity|m/s²|9.8
elds|d|المسافة بين لوحي ميليكان|Millikan plate gap|m|0.01
elVm|V|الجهد اللي يعلّق القطرة|voltage that holds the drop still|V|400
elrd|r|نصف قطر القطرة|droplet radius|m|0.000001
elrho|ρ|كثافة الزيت|oil density|kg/m³|780
elQ|Q|شحنة البرق|lightning charge|C|15
elVl|V|جهد البرق|lightning voltage|V|100000000
elEl|E|طاقة البرق|lightning energy|J|1500000000
elW|W|الشغل|work|J|0.36
elA|A|مساحة اللوح|plate area|m²|0.01
`);

EQ.add('elb',`
عدد الإلكترونات المنقولة|Number of electrons transferred|n = q / e|eln|elq/ele|elq ele|دلك البالون بالشعر ينقل مليارات الإلكترونات.|Rubbing a balloon on hair moves billions of electrons.
شحنة قبة فان دي غراف|Charge on a Van de Graaff dome|q = 4π ε₀ R V|elq|4*PI*ele0*elR*elV|ele0 elR elV|قبة 10 سم على 200 ألف فولت تحمل قرابة 2 ميكروكولوم.|A 10 cm dome at 200 kV holds about 2 µC.
أقصى جهد للقبة قبل الشرارة|Maximum dome voltage before sparking|V = E_b R|elV|elEb*elR|elEb elR|كل ما كبرت القبة قدرت تشيل جهد أعلى.|A bigger dome can hold a higher voltage.
كثافة الشحنة على الكرة|Surface charge density on a sphere|σ = q / (4π R²)|elsig|elq/(4*PI*elR*elR)|elq elR|الشحنة تتوزع على السطح الخارجي بس.|Charge spreads over the outer surface only.
طول الشرارة التقريبي|Approximate spark length|d = V / E_b|eld|elV/elEb|elV elEb|كل 3 آلاف فولت تقريبًا تقفز مليمتر في الهواء الجاف.|Roughly every 3,000 V jumps a millimetre of dry air.
سعة كرة معزولة|Capacitance of an isolated sphere|C = 4π ε₀ R|elC|4*PI*ele0*elR|ele0 elR|حتى الأرض كلها لها سعة قرابة 700 ميكروفاراد.|Even the whole Earth has a capacitance of about 700 µF.
الطاقة المخزنة على القبة|Energy stored on the dome|U = ½ C V²|elU|0.5*elC*elV*elV|elC elV|الطاقة قليلة، فالشرارة تلسع بس ما تأذي.|The energy is small, so the spark stings but does no harm.
المجال عند سطح الكرة|Field at the surface of a sphere|E = V / R|elE|elV/elR|elV elR|الأطراف المدببة مجالها أقوى فتفرّغ أسرع.|Sharp points have stronger fields, so they leak charge faster.
قوة كولوم داخل وسط عازل|Coulomb force in a dielectric medium|F = k q₁ q₂ / (κ r²)|elF|elk*elq1*elq2/(elkap*elr*elr)|elk elq1 elq2 elkap elr|في الماء تضعف القوة 80 مرة، وهذا سبب ذوبان الملح.|In water the force is 80 times weaker — why salt dissolves.
القوة المحصلة من شحنتين على خط|Net force from two charges on a line|F = k q (q₁/r₁² − q₂/r₂²)|elF|elk*elq0*(elq1/(elr1*elr1)-elq2/(elr2*elr2))|elk elq0 elq1 elr1 elq2 elr2|الإشارة تبيّن الاتجاه: موجبة يعني باتجاه الشحنة الثانية.|The sign gives the direction: positive means towards the second charge.
نقطة الاتزان بين شحنتين متشابهتين|Balance point between two like charges|x = d / (1 + √(q₂/q₁))|elx|eldd/(1+sqrt(elq2/elq1))|eldd elq2 elq1|النقطة أقرب للشحنة الأصغر.|The point sits nearer the smaller charge.
انحراف الإلكترون بين لوحين|Electron deflection between plates|y = e E L² / (2 m v²)|ely|ele*elEp*elL*elL/(2*elme*elv*elv)|ele elEp elL elme elv|هذي فكرة شاشات التلفزيون القديمة.|The idea behind old TV tubes.
زمن عبور الإلكترون|Time for an electron to cross the plates|t = L / v|elt|elL/elv|elL elv|أقل من جزء من مليار ثانية.|Less than a billionth of a second.
شحنة قطرة ميليكان|Charge on a Millikan drop|q = m g d / V|elq|elm*elg*elds/elVm|elm elg elds elVm|ميليكان اكتشف إن كل الشحنات مضاعفات لشحنة الإلكترون.|Millikan found every charge is a multiple of the electron’s.
كتلة قطرة الزيت|Mass of an oil drop|m = (4/3) π r³ ρ|elm|4/3*PI*pow(elrd,3)*elrho|elrd elrho|نقيس نصف القطر من سرعة سقوطها.|Its radius comes from how fast it falls.
عدد الإلكترونات على القطرة|Electrons on a Millikan drop|n = m g d / (V e)|eln|elm*elg*elds/(elVm*ele)|elm elg elds elVm ele|لازم يطلع رقم صحيح تقريبًا.|It should come out close to a whole number.
طاقة صاعقة البرق|Energy of a lightning strike|E = Q V|elEl|elQ*elVl|elQ elVl|صاعقة وحدة فيها طاقة تشغّل بيت أيام.|One strike holds enough energy to run a house for days.
الجهد عند منتصف شحنتين|Potential midway between two charges|V = 2k (q₁ + q₂) / d|elV|2*elk*(elq1+elq2)/eldd|elk elq1 elq2 eldd|الجهد كمية عادية فنجمعه مباشرة.|Potential is a plain number, so it simply adds.
المجال عند منتصف شحنتين مختلفتين|Field midway between opposite charges|E = 8 k q / d²|elE|8*elk*elq0/(eldd*eldd)|elk elq0 eldd|المجالان يتجهان لنفس الجهة فيتجمعان.|Both fields point the same way, so they add.
شغل تقريب شحنتين|Work to bring two charges closer|W = k q₁ q₂ (1/r₁ − 1/r)|elW|elk*elq1*elq2*(1/elr1-1/elr)|elk elq1 elq2 elr1 elr|نحتاج شغل لنقرّب شحنتين متشابهتين.|It takes work to push like charges together.
المجال بين لوحين من الشحنة|Field between plates from their charge|E = Q / (ε₀ A)|elE|elq/(ele0*elA)|elq ele0 elA|ما يعتمد على المسافة بين اللوحين.|It does not depend on the gap between the plates.
`);
