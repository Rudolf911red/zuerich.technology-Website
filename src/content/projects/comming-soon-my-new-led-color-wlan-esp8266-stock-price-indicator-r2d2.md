---
title: "R2-D2 Wi-Fi Stock Price Communicator"
date: "2015-04-27"
category: "Microcontroller"
summary: "Here we are: THE VIDEO ESP8266 driven R2-D2 WIFI attached rainbow color LED stock price communicator This is a R2-D2 which indicates with a color LED the stock price change of Poet Technologies."
cover: "../../assets/projects/comming-soon-my-new-led-color-wlan-esp8266-stock-price-indicator-r2d2/01-img_6641.jpg"
originalUrl: "https://diyhighend.wordpress.de/2015/04/27/comming-soon-my-new-led-color-wlan-esp8266-stock-price-indicator-r2d2/"
comments: [{"author":"synox","date":"2015-04-29","text":"hey ruedi, machst du noch ein Video? 🙂"},{"author":"ruedi68","date":"2015-04-30","text":"Hallo synox, ja, ein Video ist noch geplant 🙂"},{"author":"Frank Möckel","date":"2017-06-14","text":"Hallo Ruedi, ich würde mir gerne das von Dir vorgestellte Realtime Stock Price Display auf Basis des NodeMCU und OLED nachbauen. Allerdings bräuchte ich etwas Rückenwind. Gibt es dazu von Dir eventuell eine Anleitung oder kennst Du Quellen, mit deren Hilfe man zu brauchbaren Ergebnissen kommen kann? Viele Grüße aus Spremberg! Frank"},{"author":"ruedi68","date":"2017-06-29","text":"Hallo Frank, Leider habe ich keine Anleitung gemacht. Informationen über NODEMCU findest Du unter https://github.com/nodemcu/nodemcu-firmware . Die Hardware besteht aus SSD1306 OLED / ESP8266 / 5v auf 3.3V Step down Konverter und USB Stecker. Ich habe diesen Prototypen vor langer Zeit gebaut und glaube, dass es heute auch gute Alternativen zu NODEMCU geben wird. Beste Grüsse, Ruedi"}]
---

*Comming soon – my new build R2D2 It is a WIFI connected, ESP8266 driven, LUA programmed, NODEMCU Firmware based, Google finance stock/share price parsing, WS2812 LED color code communicator – yep, that it is :-)*

**Here we are: THE VIDEO**

https://www.youtube.com/watch?v=7TwxR5CRRGA

**ESP8266 driven R2-D2 WIFI attached rainbow color LED stock price communicator**

This is a R2-D2 which indicates with a color LED the stock price change of Poet Technologies.

It is driven by a ESP8266 chip whith cost only 3$. On this chip, NODEMCU is loaded to support LUA scrips. The Script contacts frequently google finance API using ESP 8266 integrated WIFI to ask share price. It parses the API answer and drives an WS2812 LED. The LED emits light in a rainbow of colors depending on current share price. Colours changes from Red (-10%) passing purpel to blue (0%) passing cyan to green (+9.9%).

PS: I am not a professional programmer, video and code may contain errors therefore it is only for education and fun purpose . In addition, on my knowledge, google finance API is not any more supported by google and could be switched off at any time

![IMG_6641](../../assets/projects/comming-soon-my-new-led-color-wlan-esp8266-stock-price-indicator-r2d2/01-img_6641.jpg)
