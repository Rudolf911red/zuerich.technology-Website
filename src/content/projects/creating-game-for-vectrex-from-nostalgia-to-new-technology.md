---
title: "Creating a Game for Vectrex"
date: "2026-10-12"
category: "Retro Gaming"
summary: "Back in my teenage years in the 1980s, the Vectrex was one of those fascinating gaming consoles that really caught my attention."
cover: "../../assets/projects/creating-game-for-vectrex-from-nostalgia-to-new-technology/01-vectrex-28c256-programmer-3-1.jpeg"
originalUrl: "https://diyhighend.wordpress.de/2026/10/12/creating-game-for-vectrex-from-nostalgia-to-new-technology/"
---

Back in my teenage years in the 1980s, the Vectrex was one of those fascinating gaming consoles that really caught my attention. I never owned one back then, but the idea always stayed with me.

Almost 40 years later, I finally bought a Vectrex of my own. What started as a nostalgic trip has turned into an exciting new electronics and programming project. My goal is to develop my own games for this unique piece of gaming history, with a little help from modern AI. AI opens up fascinating possibilities for experimenting with game concepts, generating code, and exploring new ways to bring classic hardware to life.

But before I can start creating and running my own games, I need a way to program the memory chips used in these classic cartridges. That’s why I built my own EEPROM programmer, specifically designed for the 28C256 EEPROM. The chip provides 32 kilobytes of storage and can be electrically erased and reprogrammed, making it a practical choice for experimenting with custom game ROMs and cartridge projects.

I designed and assembled the programmer myself, including the electronics and a custom enclosure. The project combines hardware design, soldering, programming and a bit of old-school tinkering. For me, that’s what makes retro computing so appealing: combining the technology of the past with the tools of today.

The Vectrex may be over 40 years old, but its distinctive vector graphics and dedicated hardware still make it a fascinating platform to explore. This EEPROM programmer is just the first step. Now that I have the hardware to write my own game data to memory chips, I can start experimenting with custom cartridges and AI-assisted game development. The goal is simple: to create something new for a console that fascinated me as a teenager, using technology that would have seemed like science fiction back then.

Stay tuned for more updates as I continue this journey into Vectrex hardware, retro gaming, and AI-powered game development!

![](../../assets/projects/creating-game-for-vectrex-from-nostalgia-to-new-technology/01-vectrex-28c256-programmer-3-1.jpeg)

![](../../assets/projects/creating-game-for-vectrex-from-nostalgia-to-new-technology/02-vectrex-28c256-programmer-2-1.jpeg)

![](../../assets/projects/creating-game-for-vectrex-from-nostalgia-to-new-technology/03-vectrex-28c256-programmer-1-1.jpeg)

[https://danceswithferrets.org/geekblog/?page\_id=903](https://danceswithferrets.org/geekblog/?page_id=903)

## Update: faster EEPROM burning software

*10 December 2026*

To burn the EEPROMs I found an easy-to-use program, the Simple EEPROM Writer by K. Adcock (2017, link above). I pimped it up into version 2.2 – together with a new firmware 1.02 for the Arduino programmer. The wiring of the Arduino stays unchanged.

This is what the original looked like:

![The original Simple EEPROM Writer by K. Adcock](/images/simple-eeprom-writer-original@2x.png)

And this is my version 2.2:

![Simple EEPROM Writer 2.2 for Vectrex 28C256 cartridges](/images/simple-eeprom-writer@2x.png)

### New: burning animation

*22 December 2026*

While the programmer works, version 2.2 now shows a small animation: the Arduino sends the bits over to the EEPROM, the chip fills up page by page, and at the end the cartridge is recognised and gets its "well done".

[/videos/eeprom-writer-burn.mp4](/videos/eeprom-writer-burn.mp4)

### Speed

| Operation (32 KB) | Original | Version 2.2 | Factor |
| --- | --- | --- | --- |
| Read | 2 min 05 s | 5 s | 25x |
| Write | 1 min 50 s | 15 s | ~7x |

Measured on the real hardware. When writing, pages that are already correct are skipped, so it can be even faster.

- 500000 baud instead of 9600 – exact on the 16 MHz Mega, so the transfer is more reliable than before, not less
- 64 bytes per command (one page of the 28C256) instead of 16
- Reading is streamed: 64 blocks per command instead of a question and answer for each block
- Pages that are already correct in the chip are not burned again. An 8 KB Vectrex game on an empty chip only needs 1/4 of the pages – which also saves wear on the chip
- Fast port access in the firmware instead of digitalWrite()

### Reliability

- No more "Test failed (Timeout)" on the first try: the program waits until the Arduino has restarted after the port is opened
- Detects a missing EEPROM, active write protection (SDP) and write errors – the original reported "OK" even without a chip
- Every page is read back and checked by the Arduino right after writing; faulty bytes are written again
- Checksum on every block in both directions, automatic retry
- Write protection (SDP) with the correct addresses 5555/2AAA for the 28C256
- "Verify" lists how many bytes differ and where

### Operation

- The window no longer freezes while working; progress bar with KB/s and the time needed
- Clear error messages with tips instead of reason codes
- Write options in the window: remove write protection first, verify after writing, write-protect afterwards (all off by default)
- Images smaller than the EEPROM are repeated if they fit an exact number of times (1/2, 1/4, …), otherwise the rest is filled with 0xFF; the message shows how much space is still free
- Data preview of the image to write or of the data read
- "Read" warns if everything is 0xFF (empty or no chip)
- Works with the old firmware 1.01 too (slower, 115200 baud)

### Vectrex

- Reads the cartridge header ("g GCE 1982" + title) and shows title and year of the game – for loaded images and for EEPROMs
- Warns when a file has no Vectrex header (wrong file?) and asks before writing it
- "Save" suggests the game title as file name

### Comfort

- Finds the Arduino's COM port by itself (e.g. "Arduino Mega 2560" or "USB-SERIAL CH340") and updates the list automatically when the Arduino is plugged in or out
- Drag & drop: drop a ROM file anywhere into the window, or onto eewriter.exe / "Open with"
- Remembers COM port, chip size, options, folders and window position; File → Recent Images lists the last 6 files
- Ctrl+O loads an image, Ctrl+S saves one

### Programmer firmware 1.02

- The LEDs light steadily while reading (green) and writing (red) instead of flickering
- Reports "READY" after start-up; the input buffer is protected against overflow
