# same atom, different colour: speaking guide

14 slides · 41 steps · planned 18:00

## Same atom

### 1. Two gems (1 min, from 0:00)

**step 0** · [open the talk here](../index.html#s1-0)

![Two gems, step 0](img/s01-0.jpg)

a ruby and an emerald. _(let them look)_ Both of these stones would be completely colourless if they were pure. _(ask the room)_ So what makes one red and the other green?

> **understand it:** pure corundum (Al₂O₃) and pure beryl (Be₃Al₂Si₆O₁₈) are both clear. The ruby is from Mogok district rock, Mandalay, Myanmar; the emerald is the 858-carat Gachalá emerald from Colombia. Both are in the Smithsonian.

**step 1** · [open the talk here](../index.html#s1-1)

![Two gems, step 1](img/s01-1.jpg)

the red comes from a trace of chromium. Roughly one aluminium atom in a hundred has been swapped for a chromium.

**step 2** · [open the talk here](../index.html#s1-2)

![Two gems, step 2](img/s01-2.jpg)

and the green comes from... _(pause)_ also chromium. Same element, same charge, same number of electrons.

→ so an atom's colours aren't only up to the atom. Let's see what sets them in the first place.

> **understand it:** in both stones it is the ion Cr³⁺ sitting where an Al³⁺ should be. Some emeralds get part of their colour from vanadium, but chromium is the classic case.

### 2. One atom, sharp levels (1.25 min, from 1:00)

**step 0** · [open the talk here](../index.html#s2-0)

![One atom, sharp levels, step 0](img/s02-0.jpg)

here's an atom, simplified to one dimension. The grey curve is the pull the electron feels. The electron is trapped in that dip, so its wave has to fit, and only certain energies work. Those are the levels.

> **understand it:** this is a real Schrödinger equation, with V = −U/cosh²(x/w), U = 10.2 eV, w = 1.5 Å. It has exactly two bound levels, at −6.77 and −1.69 eV, and the exact solution is known, which is how the numerics were checked. It is a toy atom, not chromium.

**step 1** · [open the talk here](../index.html#s2-1)

![One atom, sharp levels, step 1](img/s02-1.jpg)

to climb from one level to the other the electron needs exactly the difference, so it takes one photon of exactly that energy. One gap, one missing colour. _(point at the dark line)_

> **understand it:** 5.08 eV is in the ultraviolet, 244 nm. Emission is the same thing in reverse.

**step 2** · [open the talk here](../index.html#s2-2)

![One atom, sharp levels, step 2](img/s02-2.jpg)

now look at what the equation says. The levels come out of V, the shape of the dip. _(let the sweep run)_ Change the shape, and the levels move, and the colour moves with them. _(drag sideways to do it again)_ That's the whole talk, really. A crystal changes V.

→ so what's the simplest thing that can change it? Another atom.

> **understand it:** the sweep changes only the width w, from 1.5 to 1.1 Å and back. A narrower well squeezes the wave, which costs kinetic energy, so both levels rise by different amounts.

## Many atoms

### 3. Bring in a neighbour (1.75 min, from 2:15)

**step 0** · [open the talk here](../index.html#s3-0)

![Bring in a neighbour, step 0](img/s03-0.jpg)

two identical atoms, twelve ångströms apart. They don't know about each other. Same levels, twice. On the right I'm going to plot those levels against the distance between the atoms.

> **understand it:** 12 Å is about five times a normal bond length.

**step 1** · [open the talk here](../index.html#s3-1)

![Bring in a neighbour, step 1](img/s03-1.jpg)

push them together. _(let it run)_ The waves start to overlap, and one level becomes two. _(point at the right-hand plot, the fork)_ The top level splits first, because its wave sticks out furthest. The bottom one barely notices.

> **understand it:** outer electrons do the bonding and carry the colour; inner ones stay atomic. The splitting grows roughly exponentially as the tails overlap. At 5 Å the upper pair is at −2.41 and −1.18 eV, the lower pair at −6.98 and −6.77 eV.

**step 2** · [open the talk here](../index.html#s3-2)

![Bring in a neighbour, step 2](img/s03-2.jpg)

why two? The waves can meet in step, or out of step. In step, they add up in the middle, and the electron gets to spread over both atoms. That's lower energy. Out of step, they cancel in the middle, and that costs energy. _(drag the slider if anyone wants to see it again)_

→ two atoms, two levels. (ask the room) What do three atoms give you?

> **understand it:** these are the bonding and antibonding states. The states of the pair must be even or odd about the midpoint, because the potential is symmetric; the solver uses exactly that. The neighbour's pull also lowers both levels a little, so the split isn't symmetric about the single-atom level.

### 4. From levels to bands (1.5 min, from 4:00)

**step 0** · [open the talk here](../index.html#s4-0)

![From levels to bands, step 0](img/s04-0.jpg)

same two levels as before: one atom, then two atoms at five ångströms.

**step 1** · [open the talk here](../index.html#s4-1)

![From levels to bands, step 1](img/s04-1.jpg)

three atoms, three levels. Five atoms, five. Every atom you add brings one more.

**step 2** · [open the talk here](../index.html#s4-2)

![From levels to bands, step 2](img/s04-2.jpg)

ten. Twenty. _(pause)_ Look at the height, though. It stops growing. More atoms don't make it taller, they just fill it in.

> **understand it:** the width is set by how strongly nearest neighbours overlap, not by how many atoms there are. In the simplest model the levels are E = α + 2β cos(kπ/(N+1)), which always stay inside α ± 2β. Computed here: the upper group spans 2.25 eV for 5 atoms and 2.82 eV for 20.

**step 3** · [open the talk here](../index.html#s4-3)

![From levels to bands, step 3](img/s04-3.jpg)

a real crystal has something like ten to the twenty-three. The levels are so close together you can't tell them apart. That's a band. And the empty stretch between them is the gap.

→ so what does that do to the light?

> **understand it:** spacing between levels in a band is about 1 eV / 10²³, hopelessly smaller than thermal energy (0.025 eV). The last column is drawn as a solid block from the 20-atom edges.

### 5. A line becomes a band (1.25 min, from 5:30)

**step 0** · [open the talk here](../index.html#s5-0)

![A line becomes a band, step 0](img/s05-0.jpg)

one atom, one jump, one line. Same as before.

**step 1** · [open the talk here](../index.html#s5-1)

![A line becomes a band, step 1](img/s05-1.jpg)

in the crystal the electron can start anywhere in the lower band and land anywhere in the upper one. So the single line smears into a whole range, with a sharp start at the gap. _(point at the left edge)_ Anything below the gap goes straight through.

→ and that edge is something you can see with your own eyes.

> **understand it:** the edge is at 3.79 eV, the single atom's line was at 5.08 eV, so the crystal absorbs colours the atom would have ignored. Drawn here: every energy difference between the two bands. In a real crystal the photon carries almost no momentum, so only vertical jumps (same k) are allowed, which reshapes the range but keeps an edge.

### 6. Diamond, silicon, tin (1 min, from 6:45)

**step 0** · [open the talk here](../index.html#s6-0)

![Diamond, silicon, tin, step 0](img/s06-0.jpg)

real crystals now. Diamond: atoms packed very close, and a huge gap, five and a half electronvolts. _(point at the coloured strip)_ Visible light doesn't have enough energy to cross it, so it goes straight through. Diamond is clear.

**step 1** · [open the talk here](../index.html#s6-1)

![Diamond, silicon, tin, step 1](img/s06-1.jpg)

silicon has the same arrangement of atoms, only spaced further apart. _(ask the room)_ Above or below the coloured strip? _(advance)_ Below. Every visible photon can cross. That's why a silicon chip is a grey mirror and a diamond is a window.

> **understand it:** silicon's gap is 1.12 eV at room temperature, in the infrared (1107 nm). All four crystals have the diamond structure and four outer electrons per atom.

**step 2** · [open the talk here](../index.html#s6-2)

![Diamond, silicon, tin, step 2](img/s06-2.jpg)

germanium, smaller still. And grey tin: the gap is gone.

→ so overlap explains a lot. But it can't explain our ruby. Here's why.

> **understand it:** these are different elements, so spacing isn't the only thing that changes, but the trend is the same one the two-atom slide shows. Gaps at 300 K: diamond 5.47, Si 1.12, Ge 0.66, α-Sn about 0 eV. Bond lengths 1.54, 2.35, 2.45, 2.81 Å.

## One atom, many neighbours

### 7. One chromium, six oxygens (2 min, from 7:45)

**step 0** · [open the talk here](../index.html#s7-0)

![One chromium, six oxygens, step 0](img/s07-0.jpg)

in a ruby, only about one metal atom in a hundred is a chromium. They're strangers. Their waves never touch each other. So no chromium band, no smearing. _(pause)_ But something still changes the colour.

> **understand it:** drawn as a flat grid with 3 chromiums in 288 sites; the real lattice is three-dimensional. Mean separation at 1% is several site spacings, and the 3d orbital is compact. (Heavily doped ruby does show weak pair effects.)

**step 1** · [open the talk here](../index.html#s7-1)

![One chromium, six oxygens, step 1](img/s07-1.jpg)

zoom in on one. Each chromium is caged by six oxygens, and each oxygen is negative. The blue cloud is one of chromium's outer electrons, shaped like a four-leaf clover, and right now its leaves point straight at the oxygens. Negative next to negative. _(point at the right)_ So its energy goes up.

> **understand it:** the cloud is 2,600 points drawn from the actual d(x²−y²) probability; the two blues are the two signs of the wave. The dashed line is the energy the electron would have if the oxygens' charge were smeared evenly over a sphere.

**step 2** · [open the talk here](../index.html#s7-2)

![One chromium, six oxygens, step 2](img/s07-2.jpg)

same cloud, same oxygens. Just turn it. _(let it turn, then drag the slider)_ Now the leaves point between the oxygens, and the energy drops. Nothing about the atom changed. Only which way it points.

> **understand it:** the curve is E = Dq(1 + 5 cos 4φ), exact for this orbital in a perfect octahedral field: +6 Dq pointing at the oxygens, −4 Dq pointing between. At in-between angles the cloud is a mixture of two orbitals and the curve is its average energy, not a level.

**step 3** · [open the talk here](../index.html#s7-3)

![One chromium, six oxygens, step 3](img/s07-3.jpg)

the difference between the best and worst direction has a name. Ten D q. It measures how hard the neighbours push.

→ chromium has five of these clouds. Let's do all of them.

> **understand it:** the factor of 10 is a historical convention from the point-charge calculation. People also call it Δ, the crystal-field splitting. Nearly all of it in real oxides comes from orbital overlap with the oxygens rather than bare charge, but the 2-up, 3-down pattern is fixed by symmetry and comes out the same.

### 8. Five orbitals: two up, three down (1.5 min, from 9:45)

**step 0** · [open the talk here](../index.html#s8-0)

![Five orbitals: two up, three down, step 0](img/s08-0.jpg)

these are the five shapes that electron cloud can have. In a lone ion they all cost the same. _(point at the level)_

**step 1** · [open the talk here](../index.html#s8-1)

![Five orbitals: two up, three down, step 1](img/s08-1.jpg)

put the oxygens in. _(ask the room before you point)_ Which ones point straight at a neighbour? These two. They go up. The other three point between, and they go down.

> **understand it:** the pair is called e_g and the triplet t₂g. +6 Dq × 2 and −4 Dq × 3 add to zero: the average doesn't move, because a uniform push isn't what splits them.

**step 2** · [open the talk here](../index.html#s8-2)

![Five orbitals: two up, three down, step 2](img/s08-2.jpg)

chromium has three of these outer electrons. They take one low seat each.

> **understand it:** Cr³⁺ is 3d³. Hund's rule: three parallel spins in three different orbitals.

**step 3** · [open the talk here](../index.html#s8-3)

![Five orbitals: two up, three down, step 3](img/s08-3.jpg)

and here's the jump that makes the colour. A photon comes in, one electron goes from low to high. _(pause)_ In a lone chromium ion this gap is zero. The crystal made it.

→ so if I change the gap, I should be able to change the colour.

> **understand it:** the transition is ⁴A₂ → ⁴T₂ and its energy is exactly 10 Dq, even with electron repulsion included. A second band, ⁴A₂ → ⁴T₁, sits higher up in the violet.

### 9. Turn the gap, change the colour (1.5 min, from 11:15)

**step 0** · [open the talk here](../index.html#s9-0)

![Turn the gap, change the colour, step 0](img/s09-0.jpg)

this is the visible spectrum, and the dark hills are what chromium eats. The gap in emerald is two electronvolts, so it eats orange and red. A second hill eats the violet. What's left in the valley is green. _(point at the disc)_ That disc is the computed colour of what gets through.

> **understand it:** a model, not a measured spectrum: two bell-shaped bands centred on the published band positions (620 and 429 nm), 3400 cm⁻¹ wide, in a thick stone. The disc is the light that survives, turned into a screen colour with the standard eye-response curves and scaled to full brightness.

**step 1** · [open the talk here](../index.html#s9-1)

![Turn the gap, change the colour, step 1](img/s09-1.jpg)

now make the gap twelve percent bigger. That's all. _(let it run)_ The hills slide, the green gets eaten, and the red opens up. _(pause)_ Emerald turns into ruby. _(drag the slider back and forth)_

→ great. So why is the gap bigger in ruby? There's an obvious answer, and it's wrong.

> **understand it:** 2.00 eV to 2.24 eV, or 16,130 to 18,070 cm⁻¹. Bands at 553 and 410 nm for ruby. In-between colours on the slider are what the model gives; real stones like alexandrite sit near the crossover and look green in daylight and red by candlelight.

### 10. The whole lattice (1.75 min, from 12:45)

**step 0** · [open the talk here](../index.html#s10-0)

![The whole lattice, step 0](img/s10-0.jpg)

the obvious answer: ruby's oxygens are closer, so they push harder. It's in a lot of textbooks. Then people measured the distances with X-rays. _(point)_ One point nine six five. One point nine seven five. The same, to within the error.

> **understand it:** EXAFS measurements, ±0.01 Å. Squeezing a ruby shows the gap goes like distance to the power −4.5, so a 0.01 Å difference would give about 370 cm⁻¹ (0.05 eV). The real difference is 1,940 cm⁻¹ (0.24 eV).

**step 1** · [open the talk here](../index.html#s10-1)

![The whole lattice, step 1](img/s10-1.jpg)

so take just the chromium and its six oxygens, at those distances, and calculate the gap. Ruby and emerald come out the same. This calculation says both stones should be the same colour. _(pause)_ So what's missing?

> **understand it:** density-functional calculation of the isolated CrO₆ cluster: 16,043 cm⁻¹ for ruby and 16,188 for emerald. It even has the order backwards.

**step 2** · [open the talk here](../index.html#s10-2)

![The whole lattice, step 2](img/s10-2.jpg)

everything else. The aluminiums, the silicons, the beryllium, all the oxygens further out. Add their electric field, and the two split apart. _(point at the sum)_ It's not the nearest neighbours. It's the sum over the whole lattice.

**step 3** · [open the talk here](../index.html#s10-3)

![The whole lattice, step 3](img/s10-3.jpg)

and here's what's measured. _(pause)_ That's why rubies are red.

→ that's a level that moves a lot. There's also one that hardly moves, and it's just as useful.

> **understand it:** García-Lastra and co-workers, 2005–2008. With the lattice field: 18,179 (ruby) and 15,739 (emerald); measured 18,070 and 16,130. In ruby the chromium sits at a site with no inversion or twofold symmetry, so the lattice field there is not zero; in emerald, symmetry makes it vanish at the chromium itself. Red spinel is a third case: emerald's site symmetry and nearly the same distance, yet it's red. The method gets the direction right there but overshoots (about 20,000 against a measured 18,520).

### 11. The line that barely moves (1.75 min, from 14:30)

**step 0** · [open the talk here](../index.html#s11-0)

![The line that barely moves, step 0](img/s11-0.jpg)

along the bottom, how hard the crystal pushes. Going up, the energy of the jump. Our colour-making jump rides straight up the diagonal: push harder, it costs more. Emerald here, ruby there.

**step 1** · [open the talk here](../index.html#s11-1)

![The line that barely moves, step 1](img/s11-1.jpg)

but there's another excited state. Here the electron doesn't move to a new cloud. It just flips its spin. Same shape, same direction, so the neighbours don't care. _(point along the flat line)_

> **understand it:** this is ²E, still three electrons in the low orbitals. Computed by exact diagonalisation of all 120 three-electron states with repulsion (B = 610, C = 3267 cm⁻¹, fitted to ruby): it rises only 52 cm⁻¹ while the gap grows from 16,000 to 18,000. The dots are the measured lines, so emerald's sits slightly off a curve fitted to ruby.

**step 2** · [open the talk here](../index.html#s11-2)

![The line that barely moves, step 2](img/s11-2.jpg)

so the crystal moves one end of a jump and not the other. The hills moved by 67 nanometres between the two gems. The line moved by 11. _(pause)_ Both stones absorb different colours, but when they glow, they both glow deep red.

> **understand it:** after absorbing, the ion drops without light into ²E and gets stuck for milliseconds, because going home needs another spin flip. Then it emits at 694.3 nm (ruby) or about 683 nm (emerald). That long wait is what let Maiman build the first laser out of ruby in 1960.

**step 3** · [open the talk here](../index.html#s11-3)

![The line that barely moves, step 3](img/s11-3.jpg)

this is the same emerald from the first slide, in the dark, with a light shone in from the top. _(let them look)_ Green stone. Red glow.

→ that sharp red line turned out to be a measuring instrument.

> **understand it:** the Smithsonian's record has no caption for this photo. Reading the red cone as chromium's glow is my interpretation: it follows the beam, and emerald is known to fluoresce red at 680–683 nm. If you're asked, say so.

### 12. Ruby as a pressure gauge (1 min, from 16:15)

**step 0** · [open the talk here](../index.html#s12-0)

![Ruby as a pressure gauge, step 0](img/s12-0.jpg)

if the lattice sets the levels, then squeezing the lattice should move them. _(ask the room)_ So put a crumb of ruby between two diamonds and press.

**step 1** · [open the talk here](../index.html#s12-1)

![Ruby as a pressure gauge, step 1](img/s12-1.jpg)

the red line slides, smoothly, by an amount people have measured very carefully. _(let it run)_ So you shine a light in, read the colour of the glow, and that tells you the pressure. It's how a lot of high-pressure labs know what pressure they're at. _(drag it)_

→ so, back to the two stones.

> **understand it:** Mao, Xu and Bell 1986: P = (A/B)[(λ/λ₀)^B − 1], A = 1904 GPa, B = 7.665, λ₀ = 694.24 nm, calibrated to 80 GPa. That's nearly 800,000 atmospheres. The line moves to the red, not the blue: squeezing makes chromium's electrons spread onto the oxygens, so they repel each other less and the spin flip gets cheaper. Meanwhile the colour bands move the other way, to higher energy.

### 13. Same atom, different neighbours (0.5 min, from 17:15)

**step 0** · [open the talk here](../index.html#s13-0)

![Same atom, different neighbours, step 0](img/s13-0.jpg)

so, why does an atom's colour change inside a crystal? Because the electron feels everything around it. Neighbours that touch turn levels into bands. Neighbours that don't touch still push.

**step 1** · [open the talk here](../index.html#s13-1)

![Same atom, different neighbours, step 1](img/s13-1.jpg)

same atom. Different neighbours. _(stop there)_ Thank you. Questions?

### 14. References (0.25 min, from 17:45)

**step 0** · [open the talk here](../index.html#s14-0)

![References, step 0](img/s14-0.jpg)

Leave this up for questions, or jump back with T.
