# Sound camera v1: how it works: speaking guide

11 slides · 37 steps · planned 21:00

### 1. The board (1.5 min, from 0:00)

**step 0** · [open the talk here](../index.html#s1-0)

![The board, step 0](img/s01-0.jpg)

this 10 by 10 centimetre board is meant to show where a sound comes from. _(pause)_ A camera for noise.

**step 1** · [open the talk here](../index.html#s1-1)

![The board, step 1](img/s01-1.jpg)

the 32 small silver parts are microphones. Their positions look random. That turns out to be the clever part.

**step 2** · [open the talk here](../index.html#s1-2)

![The board, step 2](img/s01-2.jpg)

between them sits an 8 by 8 display. Each light stands for one direction.

**step 3** · [open the talk here](../index.html#s1-3)

![The board, step 3](img/s01-3.jpg)

one controller chip listens to all the microphones, does the maths and drives the lights. USB supplies the power.

→ which side does the sound come in?

> **understand it:** this is a computer picture of the design. No board has been built and no program has been written for it. The controller is an RP2350A, with two 3.3 V and 1.1 V supplies and a current-limited 5 V feed for the lights.

### 2. Two sides (1 min, from 1:30)

**step 0** · [open the talk here](../index.html#s2-0)

![Two sides, step 0](img/s02-0.jpg)

this is KiCad's 3D viewer. You look at this side, with the lights.

**step 1** · [open the talk here](../index.html#s2-1)

![Two sides, step 1](img/s02-1.jpg)

flip it over. This side faces the noise. _(let them read the printed line)_

**step 2** · [open the talk here](../index.html#s2-2)

![Two sides, step 2](img/s02-2.jpg)

each microphone hears through its own hole, 0.6 millimetres wide.

→ so 32 holes hear the same sound. What differs between them?

> **understand it:** the microphones are soldered face down, with their opening over the hole. So the viewer looks at the lights and the sound arrives from beyond the board, like a phone screen showing what its rear camera sees.

### 3. Arrival times (2.5 min, from 2:30)

**step 0** · [open the talk here](../index.html#s3-0)

![Arrival times, step 0](img/s03-0.jpg)

here is the board from its edge, with two of the microphones. A sound comes in from the upper right.

**step 1** · [open the talk here](../index.html#s3-1)

![Arrival times, step 1](img/s03-1.jpg)

it reaches the right microphone first. _(pause)_ How much further must it travel to reach the left one?

**step 2** · [open the talk here](../index.html#s3-2)

![Arrival times, step 2](img/s03-2.jpg)

this orange piece. It is one side of a right triangle, so its length is d times the sine of the angle.

**step 3** · [open the talk here](../index.html#s3-3)

![Arrival times, step 3](img/s03-3.jpg)

divide by the speed of sound and you have the delay.

**step 4** · [open the talk here](../index.html#s3-4)

![Arrival times, step 4](img/s03-4.jpg)

for microphones 5 centimetres apart and a sound 30 degrees off, that is 73 millionths of a second. The direction is hidden in that delay.

→ one pair gives one angle, and noise spoils it. With 32 microphones we can do better.

> **understand it:** the wavefront is drawn straight because the source is far away compared with the 8 cm spread of the microphones. c is the speed of sound, 343 m/s at 20 °C. Straight ahead gives no delay at all, and 90 degrees gives the most: d divided by c.

### 4. Delay and add (3 min, from 5:00)

**step 0** · [open the talk here](../index.html#s4-0)

![Delay and add, step 0](img/s04-0.jpg)

take six microphones, from the left of the board to the right.

**step 1** · [open the talk here](../index.html#s4-1)

![Delay and add, step 1](img/s04-1.jpg)

one short click arrives. The right microphone hears it first, the left one last.

**step 2** · [open the talk here](../index.html#s4-2)

![Delay and add, step 2](img/s04-2.jpg)

add the six signals as they are. The peaks miss each other, so they partly cancel.

**step 3** · [open the talk here](../index.html#s4-3)

![Delay and add, step 3](img/s04-3.jpg)

now guess a direction, work out its delays and undo them. _(watch the traces slide)_ At the right guess they line up and the sum is largest.

**step 4** · [open the talk here](../index.html#s4-4)

![Delay and add, step 4](img/s04-4.jpg)

every other guess gives less. The peak tells us the direction.

→ do that for 64 directions and you have a picture.

> **understand it:** this is called delay-and-sum beamforming. Computed here with six real microphone positions, a 5 kHz click and a source 30 degrees to the right. Adding without any delays gives 0.47 of the best loudness. With N microphones, the wanted sound grows N times while unrelated noise grows only by the square root of N. For 32 microphones that is ideally 15 dB better than one.

### 5. Live display (2.5 min, from 8:00)

**step 0** · [open the talk here](../index.html#s5-0)

![Live display, step 0](img/s05-0.jpg)

here is the whole board simulated. The blue dot is a sound source. The lights show how loud each direction adds up.

**step 1** · [open the talk here](../index.html#s5-1)

![Live display, step 1](img/s05-1.jpg)

move the source and the bright patch follows.

**step 2** · [open the talk here](../index.html#s5-2)

![Live display, step 2](img/s05-2.jpg)

now raise the pitch. _(watch the patch shrink)_ High sounds make a sharp spot. Low ones fill the display. _(drag anywhere to move the source; the slider sets the pitch)_

→ this only works because the microphones are scattered.

> **understand it:** computed live from the 32 real microphone positions for one steady tone. Lights fade out over 12 dB. The view of 45 degrees to each side is my choice for this demo; the program that would set it does not exist yet.

### 6. False images (2.5 min, from 10:30)

**step 0** · [open the talk here](../index.html#s6-0)

![False images, step 0](img/s06-0.jpg)

suppose we had placed the microphones in a neat grid. On the right is what one single sound would look like. _(let them look)_ What is wrong?

**step 1** · [open the talk here](../index.html#s6-1)

![False images, step 1](img/s06-1.jpg)

there are two spots and only one sound. The grid repeats, so two different directions fit its delays equally well.

**step 2** · [open the talk here](../index.html#s6-2)

![False images, step 2](img/s06-2.jpg)

now move the microphones to the places they have on the board. _(watch the copy dissolve)_ No second direction fits all 32 delays any more.

→ that leaves one spot. How sharp can it be?

> **understand it:** rows 24 mm apart sample the sound too coarsely, because a 16 kHz wave is only 21 mm long. It is the same effect that makes wheels turn backwards in films. The positions came from simulated annealing: a program made random moves and mostly kept the ones that lowered the worst false image, while keeping clear of the lights. Here the leftover is 13.5 dB down. The worst case over all directions is 12.3 dB down to 16 kHz and 16.5 dB down to 10 kHz, for ideal microphones in open air. With uneven microphones and the board's own reflections added, it is typically 11 dB at 16 kHz and 13 dB at 8 to 12 kHz. The spot is slightly wider than the grid's because the microphones cover a smaller area.

### 7. Sharpness and mirror (2 min, from 13:00)

**step 0** · [open the talk here](../index.html#s7-0)

![Sharpness and mirror, step 0](img/s07-0.jpg)

these fans show how wide the spot is, seen from the edge of the board. At 2 kilohertz it fills the view. At 16 it is 16 degrees.

**step 1** · [open the talk here](../index.html#s7-1)

![Sharpness and mirror, step 1](img/s07-1.jpg)

a wave can't be pinned down better than its length divided by the size of the array. At 4 kilohertz the wave is 86 millimetres long and our array is about 80. _(pause)_ That's why voices don't work well.

**step 2** · [open the talk here](../index.html#s7-2)

![Sharpness and mirror, step 2](img/s07-2.jpg)

there is a second limit. A sound behind you makes exactly the same delays as its mirror image in front, so the board can't tell them apart.

→ that's the physics. Now, how do 32 microphones reach one chip?

> **understand it:** the same rule sets the detail a telescope can see. The widths are measured on the simulated array at half power, straight ahead: 180, 67, 32 and 16 degrees. A larger board would be sharper. All microphones lie in one flat plane, so nothing distinguishes front from back except the board's own shadow. In simulation, a sound from behind comes out about 12 dB weaker at 4 kHz and 19 dB weaker at 8 kHz. The board can't use that by itself, because it doesn't know how loud the sound was.

### 8. One-bit sound (2 min, from 15:00)

**step 0** · [open the talk here](../index.html#s8-0)

![One-bit sound, step 0](img/s08-0.jpg)

sound is a smooth change in air pressure.

**step 1** · [open the talk here](../index.html#s8-1)

![One-bit sound, step 1](img/s08-1.jpg)

these microphones only ever send a one or a zero, but millions of times a second. Where the pressure is high, there are more ones.

**step 2** · [open the talk here](../index.html#s8-2)

![One-bit sound, step 2](img/s08-2.jpg)

average the neighbours and the wave comes back.

**step 3** · [open the talk here](../index.html#s8-3)

![One-bit sound, step 3](img/s08-3.jpg)

two microphones share one wire. The first is read when the clock rises, the second when it falls. So 32 microphones need only 16 wires.

→ and here are those wires.

> **understand it:** this is called pulse density modulation, and the drawing uses its simplest form with far fewer bits. The microphone accepts a clock of 1.1 to 4.8 MHz in its normal mode. The controller's programmable input block can read all 16 wires at the same instant, so the times stay comparable. That matters: 10 millionths of a second is 3.4 mm of sound travel.

### 9. Wiring in KiCad (2 min, from 17:00)

**step 0** · [open the talk here](../index.html#s9-0)

![Wiring in KiCad, step 0](img/s09-0.jpg)

this is the board in KiCad's PCB Editor. Red is copper on the front, blue is copper on the back.

**step 1** · [open the talk here](../index.html#s9-1)

![Wiring in KiCad, step 1](img/s09-1.jpg)

follow one data wire. It joins microphones 1 and 2 to the controller.

**step 2** · [open the talk here](../index.html#s9-2)

![Wiring in KiCad, step 2](img/s09-2.jpg)

this clock wire keeps eight microphones in step. There are four like it.

**step 3** · [open the talk here](../index.html#s9-3)

![Wiring in KiCad, step 3](img/s09-3.jpg)

the orange comb is a hidden layer that feeds the lights.

→ so is it finished?

> **understand it:** there are four copper layers: signals, a solid ground sheet, power, and signals again. The solid ground sheet gives each fast signal a short way back, which keeps radio noise down. The clock wires hold 122 to 148 mm of copper. A signal crosses 150 mm in about one billionth of a second, so wire length does not disturb the sound timing.

### 10. Where it stands (1.5 min, from 19:00)

**step 0** · [open the talk here](../index.html#s10-0)

![Where it stands, step 0](img/s10-0.jpg)

on the computer, the design passes every check we have.

**step 1** · [open the talk here](../index.html#s10-1)

![Where it stands, step 1](img/s10-1.jpg)

but nothing has been built, so the soldering and the crystal are untested. In simulation, finding the direction still works from 4 kilohertz up with uneven microphones, noise and an echo. At 2 kilohertz it is unreliable.

> **understand it:** the microphone datasheet gives no recommended solder pattern. Ours copies the part's own terminals. The solder around each sound hole is printed as four pieces with 0.2 mm gaps, because a closed ring would leave the middle of the stencil with nothing to hold it. ST's guide does the same for a nearly identical microphone. The crystal is the one Raspberry Pi recommends, with the same capacitors and resistor as its guide, but it hasn't been tried on this board.

### 11. References (0.5 min, from 20:30)

**step 0** · [open the talk here](../index.html#s11-0)

![References, step 0](img/s11-0.jpg)
