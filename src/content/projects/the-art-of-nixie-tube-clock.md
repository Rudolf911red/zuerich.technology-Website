---
title: "The Art of nixie tube clock"
date: "2016-08-05"
category: "Displays & Clocks"
summary: "I always was fascinated by nixie tubes and therefore of coure also from nixie tubes clocks."
cover: "../../assets/projects/the-art-of-nixie-tube-clock/01-nixie_simulation.png"
originalUrl: "https://diyhighend.wordpress.de/2016/08/05/the-art-of-nixie-tube-clock/"
---

https://www.youtube.com/watch?v=9t3Ean9lHuo

I always was fascinated by nixie tubes and therefore of coure also from nixie tubes clocks. Unfortunately I never could find a nixie clock with a unique great design which I really like. This led me to build my own one from scratch. To avoid lots of buttons and to automate time adjustment, I decided to code a ESP8266 to connect WiFi and synchronize time over Internet when clock gets power and from then on every hour.  
The ESP8266 parses the time received on Internet to a serial stream and transfer it to two 74HC595 8-BIT shift register. The two HC595 are connected to four SN74141 BCD-to-decimal decoder which drive the four nixie IN-12 tubes.

Work in progress simulation:

![](../../assets/projects/the-art-of-nixie-tube-clock/01-nixie_simulation.png)

2016 // Ruedi Wirz // Zuerich.technology
