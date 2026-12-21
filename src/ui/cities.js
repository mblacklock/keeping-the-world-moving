import { miltonMapMarkup, sheffieldMapMarkup, manchesterMapMarkup, londonMapMarkup } from './route.js';
import { miltonTerrain, sheffieldTerrain, manchesterTerrain, londonTerrain } from './terrain.js';

// Only approved playable scenarios belong in this list.
export const PLAYABLE_CITIES={
 mk:{
  slug:'milton-keynes',title:'Your first delivery contract',
  description:'Design, test and improve your electric cargo bike.',
  context:'The company is based in Milton Keynes, a city known for its extensive cycling infrastructure.',
  heading:'Six deliveries. One gentle hill.',
  map:miltonMapMarkup,terrain:miltonTerrain
 },
 a:{
  slug:'sheffield',title:'Big hills. <em>Bigger decisions.</em>',
  description:"Build your cargo bike. Test it on Sheffield's hills. Improve your design.",
  heading:'Two districts. Rolling hills.',map:sheffieldMapMarkup,terrain:sheffieldTerrain
 },
 b:{
  slug:'greater-manchester',title:'Three districts. <em>One delivery challenge.</em>',
  description:'Collect your cargo at Castlefield and deliver it to Old Trafford, the Northern Quarter and Salford Quays.',
  heading:'Castlefield Delivery Hub',map:manchesterMapMarkup,terrain:manchesterTerrain
 },
 c:{
  slug:'london',title:'Big city. <em>Big pressure to deliver.</em>',
  description:'Run a rapid delivery service across Soho and Covent Garden.',
  heading:'Central London Depot',map:londonMapMarkup,terrain:londonTerrain,cargoDecimals:1
 }
};
