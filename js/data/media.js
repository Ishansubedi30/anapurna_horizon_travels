// Wikimedia Commons photos. [file name, author, licence]. Blank means: check the file page.
const PHOTOS = {
  yak:["Bos grunniens at Letdar on Annapurna Circuit.jpg","","CC BY-SA 2.0"],
  porter:["Mountain and porter.jpg","Mithunkunwar9","CC BY-SA 4.0"],
  kagbeni:["Kagbeni Mustang-WLV-0746.jpg"],
  river:["Marsyangdi River, Nepal-WLV-2068.jpg"],
  hero:["Annapurna Massif-IMG 5221-Pano.jpg"],
  abc:["Annapurna peaks, Nepal.jpg","Vyacheslav Argenberg","CC BY 4.0"],
  ebc:["Everest, Nuptse, Khumbu Glacier, Nepal, Himalayas.jpg"],
  pokhara:["AnapurnaFromPokhara.jpg"],
  chitwan:["Chital also known as Spotted Deer or Axis deer.jpg"],
  kathmandu:["A view of Boudhanath Premises 2017 01.jpg"],
  mustang:["Lo Manthang (15798763059).jpg"],
  rafting:["Trishuli River Rafting, Nepal-3171.jpg","Bijay Chaurasia"],
  heli:["Everest-fromKalarPatar.jpg","Uwe Gille"]
};
const commons = (path, key) => `https://commons.wikimedia.org/wiki/${path}:${encodeURIComponent(PHOTOS[key][0].replace(/ /g,"_"))}`;
// Tries the downloaded copy, then Wikimedia Commons, then the illustration.
const photo = (key, alt, cls="", width=960) => {
  const remote = `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(PHOTOS[key][0].replace(/ /g,"_"))}?width=${width}`;
  return `<img class="${cls}" src="images/photos/${key}.jpg" data-remote="${remote}" data-fallback="images/${key}.svg" alt="${alt}" loading="${width>960?"eager":"lazy"}" onerror="nextSource(this)">`;
};
function nextSource(img) {
  if (img.dataset.remote) { img.src = img.dataset.remote; delete img.dataset.remote; }
  else { img.onerror = null; img.src = img.dataset.fallback; }
}
