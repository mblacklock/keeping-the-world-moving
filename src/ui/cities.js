import { miltonMapMarkup, sheffieldMapMarkup, manchesterMapMarkup, londonMapMarkup } from './route.js';

// Only approved playable scenarios belong in this list.
export const PLAYABLE_CITIES={
 mk:{
  slug:'milton-keynes',title:'Your first delivery contract',
  description:'Design, test and improve your electric cargo bike.',
  context:'The company is based in Milton Keynes, a city known for its extensive cycling infrastructure.',
  heading:'Six deliveries. One gentle hill.',
  map:miltonMapMarkup
 },
 a:{
  slug:'sheffield',title:'Big hills. <em>Bigger decisions.</em>',
  description:"Build your cargo bike. Test it on Sheffield's hills. Improve your design.",
  heading:'Two districts. Rolling hills.',map:sheffieldMapMarkup
 },
 b:{
  slug:'greater-manchester',title:'The waterfront delivery job',
  description:'Collect your cargo at Castlefield and deliver it across three districts.',
  heading:'Castlefield Delivery Hub',map:manchesterMapMarkup
 },
 c:{
  slug:'london',title:'The city delivery round',
  description:'Run a rapid delivery service across Soho and Covent Garden.',
  heading:'Central London Depot',map:londonMapMarkup,cargoDecimals:1
 }
};
