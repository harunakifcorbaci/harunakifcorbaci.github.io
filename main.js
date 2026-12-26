const projects = [
['13','H-köprü motor sürücüsü','H-bridge motor driver','KiCad / PWM / ESP32',
['Bir DC motorun dönüş yönünü ve hızını aynı kart üzerinden kontrol etmek için H-köprü tipi bir sürücü tasarladım. Devre şemasını KiCad’de çizdim ve bileşenlerin baskı devre üzerindeki yerleşimini hazırladım.',
'I designed an H-bridge driver to control both the speed and direction of a DC motor on one board. I drew the schematic and laid out the printed circuit board in KiCad.'],
['Hız ve yön kontrolü','Speed and direction','Motorun yönünü değiştirmek için H-köprü üzerinden motora uygulanan gerilimin polaritesini değiştirdim. Hızı ayarlamak için darbe genişlik modülasyonu (PWM) kullandım. Böylece motorun hangi yönde döneceğini ve ne kadar hızlı çalışacağını ayrı ayrı kontrol edebildim.',
'I used the H-bridge to reverse the polarity across the motor terminals and pulse-width modulation (PWM) to adjust speed. This let me change the speed independently of the selected direction.'],
['Prototip testleri','Prototype testing','Kart üzerinde PWM ile hız kontrolünü ve aşırı akım korumasını test ettim. Bu çalışmada şemada tasarladığım sürücü devresinin fiziksel bir motor bağlıyken verdiği tepkiyi gözlemleme fırsatı buldum.',
'I tested PWM speed control and overcurrent protection on the prototype. Connecting a motor gave me a way to observe how the circuit I had drawn behaved under a real load.']],
['2','Akıllı havalandırma sistemi','Smart ventilation system','Omron CJ2M / EasyBuilder Pro',
['Bitirme projemizde ortam sıcaklığını ve gaz sensörünün durumunu birlikte izleyen bir havalandırma prototipi geliştirdik. Sistemi hem yerel bir operatör ekranından hem de telefon üzerinden kontrol edilebilecek şekilde kurduk.',
'For our graduation project, we built a ventilation prototype that monitors temperature and gas sensor status. We provided controls on a local operator panel and a phone.'],
['Sensörden fana','From sensor to fan','Gaz algılama için MQ-2, sıcaklık ölçümü için termokupl ve Enda ET 4430 kullandık. Omron CJ2M PLC, bu iki girişin durumuna göre 12 V DC fanın çalışmasını yönetiyor. Gaz algılandığında sesli uyarı ve ekrandaki bildirim kullanıcıyı bilgilendiriyor.',
'We used an MQ-2 gas sensor and a thermocouple connected to an Enda ET 4430 temperature controller. An Omron CJ2M PLC uses both inputs to control a 12 V DC fan. A buzzer and an on-screen alert indicate gas detection.'],
['Yerel ve uzaktan kontrol','Local and remote control','EasyBuilder Pro ile hazırladığımız HMI ekranında anlık sıcaklık, gaz uyarısı ve manuel fan kontrolünü bir araya getirdik. Wi-Fi bağlantısı sayesinde kullanıcı telefondan sıcaklığı takip edebiliyor, fanı açıp kapatabiliyor ve gaz algılandığında bildirim alabiliyor.',
'We built an HMI in EasyBuilder Pro that shows the current temperature and gas alerts alongside manual fan controls. Over Wi-Fi, users can check the temperature, switch the fan on or off and receive gas notifications on their phones.']],
['2','Akıllı apartman maketi','Building automation model','Omron PLC / CX-Programmer',
['Endüstriyel Kontrol dersinde fiziksel bir apartman maketi kurdum. Bahçe sulaması, aydınlatma, bina girişi ve dairelerin elektrik beslemesi için farklı kontrol işlevlerini tek bir Omron PLC üzerinde topladım.',
'For my industrial control course, I built a physical apartment building model. I used one Omron PLC to manage garden irrigation, lighting, building access and power to individual apartments.'],
['İki farklı kontrol yöntemi','Two control strategies','CX-Programmer’da bahçe sulamasını toprak nem sensöründen gelen ölçüme bağladım. Aydınlatma için ise zamanlayıcı kullandım. Böylece aynı makette sulama toprağın durumuna göre, ışıklar da belirlediğim saatlerde devreye giriyor.',
'In CX-Programmer, I made irrigation respond to a soil moisture sensor and programmed the lights to follow a schedule. This let me demonstrate sensor-based and time-based control side by side on the same model.'],
['Bina ve daire kontrolü','Building and apartment controls','Kapı girişini şifreyle çalışacak şekilde programladım ve bina içindeki gaz sensörünü PLC üzerinden izledim. Her dairenin elektrik beslemesini ayrı kontrol edebildiğim bir yapı kurdum. NB-Designer ve EasyBuilder Pro ile bu işlevler için operatör ekranları tasarladım.',
'I programmed keypad access, monitored the indoor gas sensor through the PLC and made it possible to switch power to each apartment independently. I designed operator screens for these functions in NB-Designer and EasyBuilder Pro.']],
['3','İki eksenli görüntü takibi','Two-axis visual tracking','2 × ESP32 / OpenCV',
['Kontrol Sistemleri dersinde iki servo motor ve bir lazer modülü kullandığım bir görüntü takip prototipi geliştirdim. Sistem otomatik modda kameranın algıladığı yüzün hareketini takip ediyor. Manuel modda ise mekanizmayı el kumandasıyla kontrol edebiliyorum.',
'For my control systems course, I built a visual tracking prototype with two servo motors and a laser module. In automatic mode, the system follows the movement of a face detected in the camera feed. In manual mode, I can operate the mechanism with a handheld controller.'],
['Görüntü işleme ve otomatik takip','Image processing and automatic tracking','Kamera görüntüsünü bilgisayarda OpenCV ile işledim. Arayüzde algılanan yüzü bir çerçeve içinde gösterdim. Otomatik modda yüzün görüntüdeki konumu değiştikçe mekanizma lazer modülünü de aynı yönde hareket ettiriyordu.',
'I processed the camera feed on a computer using OpenCV and displayed a box around the detected face in the desktop interface. In automatic mode, the mechanism moved the laser module in the same direction as the face moved across the frame.'],
['İki eksenli mekanizma ve el kumandası','Two-axis mechanism and handheld controller','Lazer modülünü üstteki servo motora monte ettim. Alt servo mekanizmayı sağa ve sola döndürürken üst servo lazer modülünü yukarı ve aşağı hareket ettiriyordu. Bir ESP32 ile iki motoru kontrol ettim. İkinci ESP32’yi ise manuel kullanım için geliştirdiğim el kumandasında kullandım.',
'I mounted the laser module on the upper servo. The lower servo turned the assembly left and right, while the upper servo tilted the laser module up and down. I used one ESP32 to control both motors and a second ESP32 in the handheld controller I built for manual operation.']],
['13','Otonom yüzey temizleme robotu','Autonomous cleaning robot','Arduino / C++ / HC-SR04',
['Bir yüzeyi tararken karşısına engel çıktığında yön değiştirebilen mobil bir temizlik robotu geliştirdim. Robot ilerledikçe gövdenin altına yerleştirdiğim sünger yüzeyi siliyor.',
'I built a mobile cleaning robot that changes course when it encounters an obstacle. A sponge mounted underneath the chassis wipes the surface as the robot moves.'],
['Hareket kararı','Motion control','Arduino üzerinde çalışan C++ programında HC-SR04 ultrasonik sensöründen gelen mesafe ölçümlerini kullandım. Ön taraftaki mesafe 15 cm’nin altına düştüğünde robot ileri hareketi kesip yön değiştiriyor. Yeni yönde tekrar ölçüm alarak temizliğe devam ediyor.',
'My C++ program on the Arduino reads an HC-SR04 ultrasonic distance sensor. When the measured distance ahead drops below 15 cm, the robot stops moving forward and changes direction. It checks the new path before continuing to clean.'],
['Tarama ve geri dönüş','Coverage and return','Yüzey taraması tamamlandığında robotun başlangıç noktasına dönmesi için bir geri dönüş işlevi ekledim. Ayrıca robotun hareketini doğrudan yönlendirebilmek için uzaktan kontrol seçeneği geliştirdim.',
'I added a return function for the end of the cleaning cycle so the robot could move back to its starting point. I also implemented a remote control mode for steering it directly.']],
['1','Taşınabilir şarj cihazı','Portable power bank','18650 / 5600 mAh',
['18650 tipi şarj edilebilir pillerle 5.600 mAh nominal kapasiteli bir taşınabilir şarj cihazı yaptım. Bu projede hazır elektronik modülleri kullanarak pil grubunun bağlantılarını ve cihazın montajını üstlendim.',
'I assembled a portable power bank using rechargeable 18650 cells with a combined nominal capacity of 5,600 mAh. I wired the battery pack and assembled the device using off-the-shelf electronic modules.'],
['Şarj ve koruma','Charging and protection','Pil grubunu şarj ve koruma devrelerine bağladım. Şarj devresi pillerin yeniden dolmasını yönetirken koruma devresi pil grubunun çalışma sınırları içinde kalmasına yardımcı oluyor. Proje, bir batarya sisteminde bu iki işlevin nasıl birlikte çalıştığını incelememi sağladı.',
'I connected the battery pack to the charging and protection circuits. The charging circuit manages how the cells recharge, while the protection circuit helps keep the pack within its operating limits. The assembly gave me practical experience with how these functions work together.']],
['1','Üç fazlı transformatör analizi','Three-phase transformer analysis','FEMM / 10.5 kV / 400 V',
['Elektrik Tesisleri dersinde farklı transformatör yapılarını FEMM ile modelleyip inceledim. Ayrıntılı analiz için 50 Hz’de çalışan, 10,5 kV giriş ve 400 V çıkış gerilimine sahip üç fazlı bir transformatör üzerinde çalıştım.',
'In my electrical installations course, I modelled several transformer configurations in FEMM. For a detailed study, I examined a three-phase transformer rated at 10.5 kV on the primary side and 400 V on the secondary side at 50 Hz.'],
['Manyetik alan modeli','Magnetic field model','İncelediğim modelde primer sargı 1.310, sekonder sargı 50 sarımdan oluşuyordu. Model derinliğini 210 mm olarak aldım. Sonlu elemanlar analiziyle nüve üzerindeki manyetik akı yoğunluğunun dağılımını inceledim.',
'The model used 1,310 primary turns, 50 secondary turns and a depth of 210 mm. I used finite element analysis to examine the distribution of magnetic flux density across the core.'],
['Kayıplar ve gerilim düşümü','Losses and voltage drop','Primer ve sekonder sargı dirençlerini hesaplayarak bakır kayıplarını belirledim. Verim hesabında nüve ve bakır kayıplarını birlikte ele aldım. Gerilim düşümü hesabında ise kaçak endüktansı ihmal ederek yalnızca sargı dirençlerinin etkisini inceledim.',
'I calculated the primary and secondary winding resistances to estimate copper losses. I included both core and copper losses when estimating efficiency. For the voltage drop calculation, I neglected leakage inductance to isolate the effect of winding resistance.']]
];

const list = document.querySelector('#list');
const lang = document.querySelector('#lang');
function add(parent, tag, tr, en) {
  const el = document.createElement(tag);
  el.textContent = tr;
  if (en) el.dataset.en = en;
  parent.append(el);
  return el;
}
projects.forEach(([tags,tr,en,tech,intro,...sections],i)=>{
  const item = add(list,'details','');
  item.dataset.tags = tags;
  item.open = i === 0;
  const summary = add(item,'summary','');
  add(summary,'strong',tr,en);
  add(summary,'small',tech);
  add(item,'p',...intro);
  for (const [title,heading,body,translation] of sections) {
    const label = add(item,'h4',title,heading);
    label.style.cssText='color:var(--lime);margin:20px 0 0;font-size:1rem';
    add(item,'p',body,translation).style.marginTop='4px';
  }
});
const labels=[...document.querySelectorAll('[data-en]')];labels.forEach(el=>el.dataset.tr=el.textContent)
function change(l){document.documentElement.lang=l;labels.forEach(el=>el.textContent=el.dataset[l]);lang.textContent=l==='tr'?'EN':'TR';lang.setAttribute('aria-label',l==='tr'?'English':'Türkçe');document.title='Harun Akif Çorbacı | '+(l==='tr'?'Mühendislik Portföyü':'Engineering Portfolio')}
lang.onclick=()=>change(document.documentElement.lang==='tr'?'en':'tr')
const tabs=[...document.querySelectorAll('.filters button')]
tabs.forEach((el,i)=>{el.setAttribute('aria-pressed',!i);el.onclick=()=>{tabs.forEach(b=>{b.classList.toggle('active',b===el);b.setAttribute('aria-pressed',b===el)});let first=true;for(const d of list.children){d.hidden=i!==0&&!d.dataset.tags.includes(String(i));d.open=!d.hidden&&first;if(!d.hidden)first=false}}})
