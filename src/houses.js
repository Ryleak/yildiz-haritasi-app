// One reading for each house and the sign on its cusp. Texts live in houses-1 to houses-3.
import first from './houses-1.js';
import second from './houses-2.js';
import third from './houses-3.js';
const houses=[...first,...second,...third];
export const houseReading=(h,s,en)=>houses[h][s].split('|')[+en];
