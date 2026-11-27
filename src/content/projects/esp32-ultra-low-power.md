---
title: "ESP32 Ultra Low Power – Bitcoin Satellite Update"
date: "2020-02-29"
category: "Bitcoin & Crypto"
summary: "For my Bitcoin Satellite project I was looking for a ultra low power solution. I found one using a Attiny85."
cover: "../../assets/projects/esp32-ultra-low-power/01-img_3554-2.jpg"
originalUrl: "https://diyhighend.wordpress.de/2020/02/29/esp32-ultra-low-power/"
---

For my Bitcoin Satellite project I was looking for a ultra low power solution. I found one using a Attiny85. This processor is very simple, has no WIFI and a broader VCC range than ESP32. The idea was to measure power of the Supercaps (which are charged by solar Panel) every 30 minutes and switch on ESP32 by enabling DC Buck Step Down Converter only if Voltage is high enough to run the the complete process of getting data from internet/updating the OLED display.

Shut down current (EN earth) of DC Buck Step Down Converter is <10uA and sleep current of ATtiny85 with watchdog timer enable is also very low (around 5uA).

![](../../assets/projects/esp32-ultra-low-power/01-img_3554-2.jpg)

![](../../assets/projects/esp32-ultra-low-power/02-bildschirmfoto-2020-02-29-um-18-33-37.png)
![](../../assets/projects/esp32-ultra-low-power/03-bildschirmfoto-2020-02-29-um-18-53-18-1.png)
![](../../assets/projects/esp32-ultra-low-power/04-bildschirmfoto-2020-02-29-um-18-52-18-2.png)

019 // Ruedi Wirz // Zuerich.technology  
[Bitcoin Satellite](https://youtu.be/f0bEnJUp1AE)
