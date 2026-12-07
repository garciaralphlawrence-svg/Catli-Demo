/* Kapitan (free mode) knowledge for the Catli Dental Clinic concept site, built from data.js.
   Only facts Catli publishes. No hours and no prices are published, so the bot never invents them. */
(function () {
  var S = window.CATLI; if (!S) return;
  var site = location.href.replace(/[#?].*$/, '').replace(/[^\/]*$/, '');
  var faq = [];
  function add(q, a) { faq.push({ site: 'catli', q: q, a: a }); }
  var textUs = 'text **' + S.smsPretty + '** (SMS or Viber)';

  add(['what is catli', 'about', 'who are you', 'dental clinic', 'dentist', 'ano ito', 'sino kayo'],
    S.name + ' is a dental clinic in West Fairview, Quezon City. We care for every person\'s smile. Visits are **strictly by appointment only**: ' + textUs + ' to book.');
  add(['how much', 'price', 'rate', 'magkano', 'cost', 'presyo', 'magkano po', 'price list', 'hm', 'how much braces', 'magkano braces', 'magkano pustiso', 'magkano postiso', 'bayad'],
    'Catli doesn\'t publish a price list, because the cost depends on your teeth and the treatment plan. To get a quote, ' + textUs + ' or send a message on [Messenger](' + S.messenger + '). You can use the [book-by-text form](' + site + '#book) to prepare the message.');
  add(['where', 'address', 'location', 'saan', 'saan kayo', 'how to get there', 'map', 'fairview', 'regalado', 'one place', 'nasaan'],
    'We\'re at **' + S.address + '**. [See the map](' + site + '#visit)');
  add(['open', 'hours', 'schedule', 'what time', 'anong oras', 'open ba', 'bukas ba', 'sunday', 'saturday', 'walk in', 'walk-in', 'pwede walk in'],
    'Catli is **strictly by appointment only**, so there are no walk-in hours. ' + textUs.charAt(0).toUpperCase() + textUs.slice(1) + ' to ask for an available slot.');
  add(['book', 'booking', 'appointment', 'reserve', 'slot', 'paano mag-book', 'paano magpa appointment', 'pa-book', 'pa schedule', 'set appointment'],
    'Use the [book-by-text form](' + site + '#book): add your name, preferred date and time, and your concern. On a phone it opens your messages app with the text ready. On a computer it copies the message and opens Messenger. Or simply ' + textUs + '.');
  add(['contact', 'phone', 'number', 'call', 'landline', 'viber', 'email', 'messenger', 'facebook', 'instagram', 'tiktok', 'contact number'],
    'Text/Viber: **' + S.smsPretty + '** · Landline: [' + S.landline + '](' + S.landlineTel + ') · Email: ' + S.email + ' · [Messenger](' + S.messenger + ') · [Facebook](' + S.facebook + ') · [Instagram @catlidentalclinic](' + S.instagram + ') · [TikTok](' + S.tiktok + ')');
  add(['braces', 'orthodontic', 'ortho', 'adjustment', 'brace', 'pa braces', 'magpabraces', 'kawad'],
    'Yes, Catli does **orthodontic braces**, from pre op photos to every adjustment. They also do clear aligners and retainers. ' + textUs.charAt(0).toUpperCase() + textUs.slice(1) + ' to set a consult.');
  add(['aligner', 'clear aligner', 'invisible braces', 'retainer'],
    'Catli offers **clear aligners and retainers**, including retainers with tooth replacement. ' + textUs.charAt(0).toUpperCase() + textUs.slice(1) + ' to ask if they suit you.');
  add(['denture', 'pustiso', 'postiso', 'false teeth', 'flexible denture', 'pustiso ba'],
    'Yes, Catli makes **dentures (pustiso)**, including flexible dentures and denture + retainer. As they say: correct teeth setting means denture stability and retention. Prices aren\'t published, so ' + textUs + ' for a quote.');
  add(['bridge', 'fixed bridge', 'zirconia', 'tilite', 'missing tooth', 'nawawalang ngipin', 'bungi'],
    'For missing teeth, Catli does **fixed bridges** such as porcelain fused to zirconia and Tilite bridges, shade matched to your teeth. Dentures and retainers with tooth replacement are other options.');
  add(['crown', 'cap', 'jacket', 'loose crown', 'natanggal crown', 'gumagalaw crown'],
    'Catli does **crowns**, and can re-cement or re-insert a crown that came off. ' + textUs.charAt(0).toUpperCase() + textUs.slice(1) + ' so they can see you.');
  add(['cosmetic', 'bonding', 'restoration', 'chipped', 'peg lateral', 'veneer', 'front teeth', 'pasta', 'filling'],
    'Catli does **cosmetic restoration and bonding** for chipped teeth, peg laterals and front teeth.');
  add(['root canal', 'rct', 'screw post', 'post', 'build up'],
    'Yes: **root canal treatment**, plus screw post and build-up to restore the tooth afterwards.');
  add(['wisdom tooth', 'wisdom teeth', 'extraction', 'bunot', 'pabunot', 'third molar'],
    'Catli handles **wisdom teeth and extractions**. ' + textUs.charAt(0).toUpperCase() + textUs.slice(1) + ' to book.');
  add(['kids', 'child', 'children', 'baby teeth', 'anak', 'bata', 'pedia', 'first visit', 'gatas na ngipin'],
    'Kids are welcome! Catli does **kids\' dentistry**: first visits, baby teeth and the age of tooth loss. One little patient even travelled 3 hrs from Batangas for his first visit. Choose "Kid" in the [booking form](' + site + '#book).');
  add(['emergency', 'fractured', 'broken tooth', 'sira', 'nabasag', 'masakit', 'toothache', 'sakit ng ngipin', 'urgent'],
    'For an emergency like a **fractured tooth or crown**, ' + textUs + ' right away and ask for the soonest slot. Visits are by appointment.');
  add(['cbct', 'x-ray', 'xray', 'scan'],
    'Catli posts about **CBCT** (3D dental imaging) on Instagram. Ask about it when you text ' + S.smsPretty + '.');
  add(['online consult', 'online', 'consultation', 'consult', 'teleconsult'],
    'Catli offers **online consults**. ' + textUs.charAt(0).toUpperCase() + textUs.slice(1) + ' or message on [Messenger](' + S.messenger + ') to arrange one.');
  add(['bruxism', 'grinding', 'attrition', 'nagngangalit', 'gigil'],
    'Teeth grinding (bruxism) can wear teeth down (attrition). Ask Catli about it when you book your visit.');
  add(['doctor', 'dentist name', 'doc kim', 'doc ecka', 'doc van', 'sino dentist'],
    'Patients mention **Doc Kim**, **Doc Van** and **Doc Ecka** in their reviews, plus "the angels who are extremely welcoming and warm".');
  add(['review', 'rating', 'recommend', 'legit', 'ok ba', 'maganda ba', 'feedback'],
    '**92% recommend** Catli on Facebook (19 reviews), with 11K Facebook and 36.7K Instagram followers. One review: "Speechless experiences… Best Services and Highly recommended". [Read more](' + site + '#reviews)');
  add(['before and after', 'results', 'cases', 'photos'],
    'See real cases in the [before & after slider](' + site + '#results), or more patient photos on [Instagram @catlidentalclinic](' + S.instagram + ').');

  window.KAPITAN_KB = {
    v: 2,
    sites: { catli: { name: S.name, url: site,
      greeting: "Hi! I'm Kapitan, Catli Dental Clinic's assistant. Ask me about treatments, booking or where we are, in English or Taglish.",
      suggestions: ['How much is braces?', 'Open ba kayo today?', 'Saan kayo?', 'Paano mag-book?'],
      aliases: ['catli', 'catli dental', 'catli dental clinic'] } },
    faq: faq,
    chunks: []
  };
})();
