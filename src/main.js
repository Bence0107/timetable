import './style.css';
import { getRules, renderClock, getInfo } from './render';
import { getData, url, adatok } from './util';

getData(url, getRules);
setInterval(renderClock, 1000);

window.frissit = function frissit() {
  getInfo(adatok);
}