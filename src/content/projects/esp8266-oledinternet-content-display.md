---
title: "ESP8266 OLED/Internet content Display"
date: "2015-07-01"
category: "Displays & Clocks"
summary: "The idea was to build a WIFI connected OLED display which is able to show any contend from Internet in realtime without any additional computer involved."
cover: "../../assets/projects/esp8266-oledinternet-content-display/cover-video.jpg"
originalUrl: "https://diyhighend.wordpress.de/2015/07/01/esp8266-oledinternet-content-display/"
comments: [{"author":"Synox","date":"2015-07-16","text":"cool! Wo gibt’s die Teile zu kaufen, und gibst du den sourcecode frei? 🙂"},{"author":"ruedi68","date":"2015-07-20","text":"Hallo Synox, Freut mich dass es Dir gefällt 🙂 OLED/ESP8266/5v auf 3.3V Step down konverter und USB Stecker gibts auf Ebay zu kaufen. Dann musst Du Dich aber noch mit LUA (NODEMCU) beschäftigen da dies auf den ESP8266 als FIRMWARE muss da das Programm aus zwei LUA Scrips besteht. Zum laden des NODEMCU und LUA Codes brauchst Du noch ein USB – TTL converter. Alles dazu findest Du auf dem Internet. Hast Du das beisammen, kann ich Dir gerne den LUA code geben, falls Du Ihn nur privat zum damit rumbasteln möchtest. Du musst aber beachten, dass ich kein professioneller Programmierer bin und der code Fehler drin haben kann. Auch ist die Quelle des Aktienkurses welcher angezeigt wird nicht mehr ofiziell online und kann jederzeit abgeschaltet werden oder fehlerhaft sein (Yahoo finance). Beste Grüsse, Ruedi"},{"author":"Florian","date":"2016-02-21","text":"Hallo Ruedi Dein Projekt gefällt mir sehr! Ich habe alle benötigten Teile hier herumliegen (OLED, ESP8266, Step Down Converter und Stomversorgung). Ein ESP8266 Modul habe ich bereits mit NODEMCU geflasht. Kannst du mir den Quellcode zusenden? LG aus der Schweiz Florian"},{"author":"ruedi68","date":"2016-03-10","text":"Hallo Florian Freut mich dass es Dir gefällt 🙂 Ich kann Dir gerne den LUA code geben, falls Du Ihn nur privat zum damit rumbasteln möchtest und nicht weitergibst. Du musst aber beachten, dass ich kein professioneller Programmierer bin und der code Fehler drin haben kann. Auch ist die Quelle des Aktienkurses welcher angezeigt wird nicht mehr ofiziell online und kann jederzeit abgeschaltet werden oder fehlerhaft sein (Yahoo finance). Schick mir doch Deine Email Adresse und ich sende dir den code. Beste Grüsse, Ruedi"},{"author":"Eric","date":"2016-04-14","text":"Can I know how to control the OLED using 8266? Are you using u8glib? Can you send me any link for the solution? thx"},{"author":"ruedi68","date":"2016-04-19","text":"Hi Eric, I used nodemcu, please find more information about at https://github.com/nodemcu/nodemcu-firmware"}]
---

The idea was to build a WIFI connected OLED display which is able to show any contend from Internet in realtime without any additional computer involved.

Which the ESP8266 and a SSD1306 OLED I found a way to do so on a very low cost basis of only 10$ in total.

https://www.youtube.com/watch?v=FDfNMR4a8-s
