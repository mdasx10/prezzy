# same atom, different colour: speaking guide

23 slides · 74 steps · planned 20:00

## Same atom

### 1. Two gems (0.75 min, from 0:00)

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

### 2. One atom, sharp levels (1.25 min, from 0:45)

**step 0** · [open the talk here](../index.html#s2-0)

![One atom, sharp levels, step 0](img/s02-0.jpg)

here's an atom, simplified to one dimension. The grey curve is the pull the electron feels. It's trapped in that dip, so its wave has to fit, and only certain energies work. Those are the levels.

**step 1** · [open the talk here](../index.html#s2-1)

![One atom, sharp levels, step 1](img/s02-1.jpg)

to climb, the electron needs exactly the difference, so it takes one photon of exactly that energy. One gap, one missing colour. _(point at the dark line)_

> **understand it:** 5.08 eV is in the ultraviolet, 244 nm. Emission is the same thing in reverse.

**step 2** · [open the talk here](../index.html#s2-2)

![One atom, sharp levels, step 2](img/s02-2.jpg)

this is the Schrödinger equation. Kinetic energy, plus V, the shape of the dip. I picked a V you can solve exactly.

> **understand it:** it's the Pöschl–Teller well, with U = 10.2 eV and w = 1.5 Å. A toy atom, not chromium.

**step 3** · [open the talk here](../index.html#s2-3)

![One atom, sharp levels, step 3](img/s02-3.jpg)

so here are the levels. _(point at s)_ At this width s is exactly two, so the brackets are two squared and one squared: the bottom level is four times deeper than the top one. And w is sitting right there in the answer. _(let the sweep run)_ Change the shape, the levels move, the colour moves. That's the whole talk: a crystal changes V.

→ so what's the simplest thing that can change it? Another atom.

> **understand it:** ħ²/2mw² = 3.81/2.25 = 1.69 eV, so E₁ = −4 × 1.69 = −6.77 and E₂ = −1.69 eV, and the photon is 3ħ²/2mw² = 5.08 eV. Bound states exist for n < s + 1, so this well has two. The sweep takes w from 1.5 to 1.1 Å at fixed U; s changes too, so the levels don't simply scale as 1/w². Drag sideways to do it by hand.

## Many atoms

### 3. Bring in a neighbour (1 min, from 2:00)

**step 0** · [open the talk here](../index.html#s3-0)

![Bring in a neighbour, step 0](img/s03-0.jpg)

two identical atoms, twelve ångströms apart. They don't know about each other. Same levels, twice. On the right I'm going to plot those levels against the distance between the atoms.

> **understand it:** 12 Å is about five times a normal bond length.

**step 1** · [open the talk here](../index.html#s3-1)

![Bring in a neighbour, step 1](img/s03-1.jpg)

push them together. _(let it run, or grab an atom and do it yourself)_ The waves start to overlap, and one level becomes two. _(point at the right-hand plot, the fork)_ The top level splits first, because its wave sticks out furthest. The bottom one barely notices.

> **understand it:** outer electrons do the bonding and carry the colour; inner ones stay atomic. The splitting grows roughly exponentially as the tails overlap. At 5 Å the upper pair is at −2.41 and −1.18 eV, the lower pair at −6.98 and −6.77 eV.

**step 2** · [open the talk here](../index.html#s3-2)

![Bring in a neighbour, step 2](img/s03-2.jpg)

why two? The waves can meet in step, or out of step. In step, they add up in the middle. Out of step, they cancel there, and that costs energy.

→ that's the picture. The maths behind it is a two by two matrix, and we'll use it twice.

> **understand it:** these are the bonding and antibonding states. The pair is symmetric about its midpoint, so every state must be even or odd; the solver uses exactly that.

### 4. The two-by-two matrix (1.25 min, from 3:00)

**step 0** · [open the talk here](../index.html#s4-0)

![The two-by-two matrix, step 0](img/s04-0.jpg)

here's that top fork again, zoomed in. The electron can be on atom one or on atom two, so write its wave as some of each. c one and c two are how much.

**step 1** · [open the talk here](../index.html#s4-1)

![The two-by-two matrix, step 1](img/s04-1.jpg)

put that into Schrödinger's equation and you get this. Alpha is the energy of sitting on one atom. Beta is what links the two: how much the waves overlap. _(point at the dashed line)_ Alpha is the middle of the fork.

> **understand it:** α = ⟨φ₁|H|φ₁⟩ and β = ⟨φ₁|H|φ₂⟩, with φ₁ and φ₂ made orthogonal. α drifts slightly with distance because the neighbour's pull reaches in. That's why the dashed line isn't quite flat.

**step 2** · [open the talk here](../index.html#s4-2)

![The two-by-two matrix, step 2](img/s04-2.jpg)

_(ask the room)_ when does that have a solution? When the determinant is zero. Alpha minus E, squared, equals beta squared. So E is alpha plus beta, or alpha minus beta. _(point at the arrows)_ The average stays put. The link splits it.

**step 3** · [open the talk here](../index.html#s4-3)

![The two-by-two matrix, step 3](img/s04-3.jpg)

put each energy back in and you get the two waves: added, and subtracted. That's the in-step and out-of-step picture. _(let the sweep run)_ And pull the atoms apart: beta dies away, and the fork closes.

→ two atoms, two by two. So for a whole crystal...

> **understand it:** at 5 Å, α = −1.79 and β = 0.61 eV; at 9 Å β is about 0.05. The tails decay like e^(−κa), so β does too. Which sign goes with which wave depends on how you point φ₂; the two energies don't.

### 5. From levels to bands (0.5 min, from 4:15)

**step 0** · [open the talk here](../index.html#s5-0)

![From levels to bands, step 0](img/s05-0.jpg)

one atom, then two. _(ask the room)_ What do three give you?

**step 1** · [open the talk here](../index.html#s5-1)

![From levels to bands, step 1](img/s05-1.jpg)

three. Every atom adds a level. But look at the height: it stops growing. More atoms only fill it in.

> **understand it:** the upper group spans 2.25 eV for 5 atoms and 2.82 eV for 20.

**step 2** · [open the talk here](../index.html#s5-2)

![From levels to bands, step 2](img/s05-2.jpg)

a real crystal has about ten to the twenty-three. You can't tell them apart any more. That's a band, and the empty stretch is the gap.

→ so why does the height stop growing? The same matrix tells you.

> **understand it:** the last column is drawn as a solid block from the 20-atom edges.

### 6. The band is a cosine (1.25 min, from 4:45)

**step 0** · [open the talk here](../index.html#s6-0)

![The band is a cosine, step 0](img/s06-0.jpg)

a long row of atoms. Each one is linked only to the neighbour on its left and the one on its right, so every row of the matrix is the same line. _(point at the stack)_ These are the twenty-atom levels from a moment ago.

> **understand it:** the matrix has α down the diagonal and β on either side of it.

**step 1** · [open the talk here](../index.html#s6-1)

![The band is a cosine, step 1](img/s06-1.jpg)

every atom looks the same, so guess a wave that only changes its phase from one atom to the next. Everything cancels, and out drops a cosine. _(point at the arrow)_ A cosine only goes from minus one to one, so the band can't be taller than four beta, however many atoms you add.

> **understand it:** this is Bloch's theorem in one line. k is the phase step per unit length; ka from 0 to π covers it. β is negative for the lower band and positive for the upper one, which is why they curve opposite ways.

**step 2** · [open the talk here](../index.html#s6-2)

![The band is a cosine, step 2](img/s06-2.jpg)

now the test. Those twenty levels came from solving the full equation, with no cosine in it. _(let them land)_ Bottom band: right on it. Top band: _(pause)_ not quite.

> **understand it:** the curves are least-squares fits, with each level placed at ka = jπ/21, the standing waves of a 20-atom chain. Lower band: within 0.004 eV. Upper: up to 0.41 eV off, with β = 0.65 eV, close to the 0.61 from two atoms.

**step 3** · [open the talk here](../index.html#s6-3)

![The band is a cosine, step 3](img/s06-3.jpg)

because we only counted next-door neighbours, and the top waves reach further than that. Add the second neighbour, the third, and it fits.

→ so now we can say exactly which photons a crystal eats.

> **understand it:** with links out to the fourth neighbour the upper band fits to 0.06 eV. This is a tight-binding model, and adding hops until it fits is how it's really used.

### 7. A line becomes a band (0.75 min, from 6:00)

**step 0** · [open the talk here](../index.html#s7-0)

![A line becomes a band, step 0](img/s07-0.jpg)

one atom, one jump, one line. Same as before.

**step 1** · [open the talk here](../index.html#s7-1)

![A line becomes a band, step 1](img/s07-1.jpg)

in the crystal the levels bend with k. And a photon can lift an electron but it can't really push it sideways, so k stays the same. The jump is straight up.

> **understand it:** the photon's own k is 2π/λ, about 0.003 per ångström here, against π/a = 0.63. That's a couple of hundred times smaller.

**step 2** · [open the talk here](../index.html#s7-2)

![A line becomes a band, step 2](img/s07-2.jpg)

so slide along k and the jump changes size. _(let it run)_ One line has become a whole range, and it starts at the smallest jump. _(point at the left edge)_ That's the gap. Anything below it goes straight through. Diamond's gap is bigger than any photon you can see, so diamond is clear.

→ so overlap explains a lot. But it can't explain our ruby. Here's why.

> **understand it:** diamond's gap is 5.5 eV and visible photons stop at about 3.3. In this toy crystal, 3.79 eV at ka = π up to 6.98 eV at k = 0; the lone atom's line was at 5.08. The smallest jump here is vertical, a direct gap. Silicon's isn't, which is why it absorbs weakly near its edge. Drag along the bands to move k.

## One atom, many neighbours

### 8. One chromium, six oxygens (1.25 min, from 6:45)

**step 0** · [open the talk here](../index.html#s8-0)

![One chromium, six oxygens, step 0](img/s08-0.jpg)

in a ruby, only about one metal atom in a hundred is a chromium. They're strangers. Their waves never touch each other. So no chromium band, no smearing. _(pause)_ But something still changes the colour.

> **understand it:** drawn as a flat grid with 3 chromiums in 288 sites; the real lattice is three-dimensional. Mean separation at 1% is several site spacings, and the 3d orbital is compact. (Heavily doped ruby does show weak pair effects.)

**step 1** · [open the talk here](../index.html#s8-1)

![One chromium, six oxygens, step 1](img/s08-1.jpg)

zoom in on one. Each chromium is caged by six oxygens, and each oxygen is negative. The blue cloud is one of chromium's outer electrons, shaped like a four-leaf clover, and right now its leaves point straight at the oxygens. Negative next to negative. _(point at the right)_ So its energy goes up.

> **understand it:** the cloud is 2,600 points drawn from the actual d(x²−y²) probability; the two blues are the two signs of the wave. The dashed line is the energy the electron would have if the oxygens' charge were smeared evenly over a sphere.

**step 2** · [open the talk here](../index.html#s8-2)

![One chromium, six oxygens, step 2](img/s08-2.jpg)

same cloud, same oxygens. Just turn it. _(let it turn, then drag along the curve)_ Now the leaves point between the oxygens, and the energy drops. _(point at the formula)_ Four oxygens around the circle, so it repeats four times. Remember the one and the five.

> **understand it:** exact for this orbital in a perfect octahedral field, with Dq as the unit of energy: +6 Dq pointing at the oxygens, −4 Dq pointing between. At in-between angles the cloud is a mixture of two orbitals and the curve is its average energy, not a level.

**step 3** · [open the talk here](../index.html#s8-3)

![One chromium, six oxygens, step 3](img/s08-3.jpg)

the difference between the best and worst direction has a name. Ten D q. It measures how hard the neighbours push.

→ so where do the one and the five come from? You've already solved it.

> **understand it:** the factor of 10 is a historical convention from the point-charge calculation. People also call it Δ, the crystal-field splitting. Nearly all of it in real oxides comes from orbital overlap with the oxygens rather than bare charge, but the 2-up, 3-down pattern is fixed by symmetry and comes out the same.

### 9. The same matrix again (1 min, from 8:00)

**step 0** · [open the talk here](../index.html#s9-0)

![The same matrix again, step 0](img/s09-0.jpg)

looking down from above now. In a lone atom the electron runs around the nucleus, one way or the other. Smooth rings, same energy. So write its wave as some of each. _(pause)_ Look familiar?

> **understand it:** these are the d states with angular momentum +2 and −2 about the vertical axis. The picture is the density seen from above, with the four oxygens in that plane; two more sit above and below.

**step 1** · [open the talk here](../index.html#s9-1)

![The same matrix again, step 1](img/s09-1.jpg)

it's the same matrix. One on the diagonal, five off it. Last time the link was two atoms overlapping. This time it's one atom, and the link is the oxygens. _(ask the room)_ So what are the energies?

> **understand it:** the off-diagonal element is ⟨+2|V|−2⟩. It picks out the part of V that goes like cos 4φ, which only four-fold neighbours can supply. Checked by summing six point charges directly: 1.000 and 5.000 Dq.

**step 2** · [open the talk here](../index.html#s9-2)

![The same matrix again, step 2](img/s09-2.jpg)

one plus five, one minus five. Six and minus four. _(let it run)_ Add the two rings and you get a standing wave that points at the oxygens. Subtract them, and it points between. Same trick as the two atoms.

→ that's two of chromium's five clouds. Here are all of them.

> **understand it:** e^(+2iφ) + e^(−2iφ) = 2cos 2φ, the d(x²−y²) shape, and the difference gives sin 2φ, which is d(xy). The other three don't mix: m = 0 sits at +6 Dq and m = ±1 at −4 Dq. Total: 6 + 6 − 4 − 4 − 4 = 0.

### 10. Five orbitals: two up, three down (0.75 min, from 9:00)

**step 0** · [open the talk here](../index.html#s10-0)

![Five orbitals: two up, three down, step 0](img/s10-0.jpg)

these are the five shapes that electron cloud can have. In a lone ion they all cost the same. _(point at the level)_

**step 1** · [open the talk here](../index.html#s10-1)

![Five orbitals: two up, three down, step 1](img/s10-1.jpg)

put the oxygens in. _(ask the room before you point)_ Which ones point straight at a neighbour? These two. They go up. The other three point between, and they go down.

> **understand it:** the pair is called e_g and the triplet t₂g. +6 Dq × 2 and −4 Dq × 3 add to zero: the average doesn't move, because a uniform push isn't what splits them.

**step 2** · [open the talk here](../index.html#s10-2)

![Five orbitals: two up, three down, step 2](img/s10-2.jpg)

chromium has three of these outer electrons. They take one low seat each.

> **understand it:** Cr³⁺ is 3d³. Hund's rule: three parallel spins in three different orbitals.

**step 3** · [open the talk here](../index.html#s10-3)

![Five orbitals: two up, three down, step 3](img/s10-3.jpg)

and here's the jump that makes the colour. A photon comes in, one electron goes from low to high. _(pause)_ In a lone chromium ion this gap is zero. The crystal made it.

→ so how big is that gap? We can work it out.

> **understand it:** the transition is ⁴A₂ → ⁴T₂ and its energy is exactly 10 Dq, even with electron repulsion included. A second band, ⁴A₂ → ⁴T₁, sits higher up in the violet.

### 11. How big is the gap? (1.25 min, from 9:45)

**step 0** · [open the talk here](../index.html#s11-0)

![How big is the gap?, step 0](img/s11-0.jpg)

treat the oxygens as six little charges of minus two, and add up Coulomb's law. _(point)_ Ruby's measured gap is up here: 2.24 electronvolts. Can six charges make that?

**step 1** · [open the talk here](../index.html#s11-1)

![How big is the gap?, step 1](img/s11-1.jpg)

the electron is close in, the oxygens are further out, so expand in r over a. The first piece is a constant: it lifts everything the same. The x, y and z pieces cancel, because the cage is symmetric. The first thing that can tell directions apart is fourth order.

> **understand it:** odd terms vanish by inversion. The quadratic term could only be x² + y² + z², and Coulomb potentials obey ∇²V = 0, so its coefficient is zero. The sixth-order term exists but averages to zero for d electrons, which only see up to fourth order. r⁴ over a⁵ is where the fifth power comes from.

**step 2** · [open the talk here](../index.html#s11-2)

![How big is the gap?, step 2](img/s11-2.jpg)

average that over chromium's electron and there's the gap. Fourth power of the electron's size, over the fifth power of the distance. Put the numbers in: _(pause)_ 0.54. We needed 2.24.

> **understand it:** ⟨r⁴⟩ = 4.23 bohr⁴ from a Hartree–Fock calculation of Cr³⁺, a = 1.965 Å = 3.713 bohr. (5/3) × 2 × 4.23 / 3.713⁵ = 0.0200 hartree = 0.54 eV.

**step 3** · [open the talk here](../index.html#s11-3)

![How big is the gap?, step 3](img/s11-3.jpg)

so how wrong is it? The size is off by a factor of four. But the slope is almost right: squeeze a ruby and the gap really does go like distance to the minus four and a half. The oxygens aren't points. Their electrons overlap with chromium's, and overlap splits levels too. That's our beta again.

→ take the measured gap, then. What colour does it make?

> **understand it:** 0.54/2.24 = 24%. In ligand-field theory each chromium orbital that points at the oxygens pairs up with an oxygen orbital in a two-by-two matrix with unequal diagonals, and the chromium-like state gets pushed up by roughly β²/(energy difference). The red line is drawn through ruby's measured point with the published exponent 4.5; it isn't a set of measurements over this whole range.

### 12. Turn the gap, change the colour (1 min, from 11:00)

**step 0** · [open the talk here](../index.html#s12-0)

![Turn the gap, change the colour, step 0](img/s12-0.jpg)

this is the visible spectrum, and the dark hills are what chromium eats. Emerald's gap is two electronvolts. Turn that into a wavelength, h c over the gap, and it eats orange, around 620. A second hill eats the violet. What's left in the valley is green. _(point at the disc)_ That disc is the computed colour of what gets through.

> **understand it:** a model, not a measured spectrum: two bell-shaped bands centred on the published band positions (620 and 429 nm), 3400 cm⁻¹ wide, in a thick stone. The disc is the light that survives, turned into a screen colour with the standard eye-response curves and scaled to full brightness.

**step 1** · [open the talk here](../index.html#s12-1)

![Turn the gap, change the colour, step 1](img/s12-1.jpg)

now make the gap twelve percent bigger. That's all. _(let it run)_ The hills slide, the green gets eaten, and the red opens up. _(pause)_ Emerald turns into ruby. _(pull the hill back and forth along the colours)_

→ great. So why is the gap bigger in ruby? There's an obvious answer, and it's wrong.

> **understand it:** 2.00 eV to 2.24 eV, or 16,130 to 18,070 cm⁻¹. Bands at 553 and 410 nm for ruby. In-between colours on the slider are what the model gives; real stones like alexandrite sit near the crossover and look green in daylight and red by candlelight.

### 13. The whole lattice (1.5 min, from 12:00)

**step 0** · [open the talk here](../index.html#s13-0)

![The whole lattice, step 0](img/s13-0.jpg)

the obvious answer: ruby's oxygens are closer, so they push harder. It's in a lot of textbooks. Then people measured the distances with X-rays. _(point)_ One point nine six five. One point nine seven five. The same, to within the error.

> **understand it:** EXAFS measurements, ±0.01 Å.

**step 1** · [open the talk here](../index.html#s13-1)

![The whole lattice, step 1](img/s13-1.jpg)

we know how the gap goes with distance, so check. That tiny difference, to the power four and a half: two percent. The colour change needs twelve. _(pause)_ The textbook answer is six times too small.

> **understand it:** 1.975/1.965 = 1.0051, to the 4.5 is 1.023, or 373 of the 1,940 cm⁻¹. The distances carry ±0.01 Å, so the true effect could be anywhere from about zero to 5%. Still nowhere near 12.

**step 2** · [open the talk here](../index.html#s13-2)

![The whole lattice, step 2](img/s13-2.jpg)

so take just the chromium and its six oxygens, at those distances, and calculate the gap. Ruby and emerald come out the same. This calculation says both stones should be the same colour. _(pause)_ So what's missing?

> **understand it:** density-functional calculation of the isolated CrO₆ cluster: 16,043 cm⁻¹ for ruby and 16,188 for emerald. It even has the order backwards.

**step 3** · [open the talk here](../index.html#s13-3)

![The whole lattice, step 3](img/s13-3.jpg)

everything else. The aluminiums, the silicons, the beryllium, all the oxygens further out. Add their electric field, and the two split apart. _(point at the sum)_ It's not the nearest neighbours. It's the sum over the whole lattice.

**step 4** · [open the talk here](../index.html#s13-4)

![The whole lattice, step 4](img/s13-4.jpg)

and here's what's measured. _(pause)_ That's why rubies are red.

→ that's a level that moves a lot. There's also one that hardly moves, and it's just as useful.

> **understand it:** García-Lastra and co-workers, 2005–2008. With the lattice field: 18,179 (ruby) and 15,739 (emerald); measured 18,070 and 16,130. In ruby the chromium sits at a site with no inversion or twofold symmetry, so the lattice field there is not zero; in emerald, symmetry makes it vanish at the chromium itself. Red spinel is a third case: emerald's site symmetry and nearly the same distance, yet it's red. The method gets the direction right there but overshoots (about 20,000 against a measured 18,520).

### 14. The line that barely moves (1.25 min, from 13:30)

**step 0** · [open the talk here](../index.html#s14-0)

![The line that barely moves, step 0](img/s14-0.jpg)

along the bottom, how hard the crystal pushes. Going up, the energy of the jump. Our colour-making jump rides straight up the diagonal: push harder, it costs more. Emerald here, ruby there.

**step 1** · [open the talk here](../index.html#s14-1)

![The line that barely moves, step 1](img/s14-1.jpg)

but there's another excited state. Here the electron doesn't move to a new cloud. It just flips its spin. Same shape, same direction, so the neighbours don't care. _(point at the formulas)_ Look for the crystal in the second one. There's no D q in it at all. _(point along the flat line)_

> **understand it:** 9B + 3C is the first-order result: 15,290 cm⁻¹ with ruby's B and C, against 14,403 measured. Mixing with higher states brings it down by 6% and leaves a very slight slope. This is ²E, still three electrons in the low orbitals. Computed by exact diagonalisation of all 120 three-electron states with repulsion (B = 610, C = 3267 cm⁻¹, fitted to ruby): it rises only 52 cm⁻¹ while the gap grows from 16,000 to 18,000. The dots are the measured lines, so emerald's sits slightly off a curve fitted to ruby.

**step 2** · [open the talk here](../index.html#s14-2)

![The line that barely moves, step 2](img/s14-2.jpg)

so the crystal moves one end of a jump and not the other. The hills moved by 67 nanometres between the two gems. The line moved by 11. _(pause)_ Both stones absorb different colours, but when they glow, they both glow deep red.

> **understand it:** after absorbing, the ion drops without light into ²E and gets stuck for milliseconds, because going home needs another spin flip. Then it emits at 694.3 nm (ruby) or about 683 nm (emerald). That long wait is what let Maiman build the first laser out of ruby in 1960.

**step 3** · [open the talk here](../index.html#s14-3)

![The line that barely moves, step 3](img/s14-3.jpg)

this is the same emerald from the first slide, in the dark, with a light shone in from the top. _(let them look)_ Green stone. Red glow.

→ everything so far has been a crystal. Here's something that isn't.

> **understand it:** the Smithsonian's record has no caption for this photo. Reading the red cone as chromium's glow is my interpretation: it follows the beam, and emerald is known to fluoresce red at 680–683 nm. If you're asked, say so.

## No lattice at all

### 15. A third green thing (0.75 min, from 14:45)

**step 0** · [open the talk here](../index.html#s15-0)

![A third green thing, step 0](img/s15-0.jpg)

one more green thing. _(let them look)_ A wine bottle, 1974. _(ask the room)_ What do you think makes this one green?

> **understand it:** homemade Cabernet from the Napa grower Nathan Fay, in the Smithsonian's National Museum of American History.

**step 1** · [open the talk here](../index.html#s15-1)

![A third green thing, step 1](img/s15-1.jpg)

chromium. _(pause)_ Same atom as the ruby and the emerald.

> **understand it:** green bottle glass is normally coloured with a little chromium oxide, usually with some iron as well. Nobody has published an analysis of this particular bottle, so say "bottles like this" if you're pushed.

**step 2** · [open the talk here](../index.html#s15-2)

![A third green thing, step 2](img/s15-2.jpg)

here's the gap for our two gems, and here are ten glasses people have measured. All of them push a bit less than emerald, so they land on the green side. _(pause)_ But glass has no lattice. Nothing in there repeats. And I've just spent fifteen minutes telling you the crystal does it.

→ so let's take the crystal away and see what survives.

> **understand it:** the ten are fluoride, tellurite, phosphate and silica glasses, 1.79 to 1.98 eV; ordinary silicate glasses sit in the same range. In glass chromium still gets its cage of six oxygens, but every cage is a slightly different size, so each chromium has its own 10 Dq. You see it in the red glow: that sharp line smears to about 200 cm⁻¹ wide in silicate glass, roughly ten times ruby's.

### 16. Scramble the lattice (1 min, from 15:30)

**step 0** · [open the talk here](../index.html#s16-0)

![Scramble the lattice, step 0](img/s16-0.jpg)

everything so far used one thing: the pattern repeats. _(point left)_ Every atom has three links, and every ring has six sides. _(point right)_ And it has bands and a gap.

> **understand it:** a flat stand-in for a real crystal, 160 atoms in an endless sheet. Every thin line on the right is a computed level.

**step 1** · [open the talk here](../index.html#s16-1)

![Scramble the lattice, step 1](img/s16-1.jpg)

now I'll wreck it. _(let it run; P stops it on one swap, P again carries on)_ Swap links, one at a time. Rings with five sides, seven, eight. The pattern is gone, and so is k: there's no "next atom along" any more. That's glass. _(ask the room)_ Hands up if you think the gap is gone too.

> **understand it:** 40 link swaps, each followed by letting the atoms settle. Bloch's theorem needs the repeat, so ka stops meaning anything. The picture of glass as a random network with the crystal's local bonding is Zachariasen's, from 1932.

**step 2** · [open the talk here](../index.html#s16-2)

![Scramble the lattice, step 2](img/s16-2.jpg)

_(pause)_ still there. You knew that already: a window is glass, and visible light goes straight through it. _(drag the network sideways, back and forth)_ Crystal, glass. The gap doesn't care.

→ which is strange, because I just threw away the thing we used to get the bands. So why does it survive?

> **understand it:** in this model the gap is 1.10 β at every stage of the scramble, worked out from the full matrix (480 by 480) at the start, middle and end.

### 17. Why the gap survives (1 min, from 16:30)

**step 0** · [open the talk here](../index.html#s17-0)

![Why the gap survives, step 0](img/s17-0.jpg)

pick one link. _(point at the yellow one)_ Two electron clouds, one from each end, pointing at each other. That's our two by two matrix again. Alpha plus beta, alpha minus beta. Every link in the glass gives those same two levels.

> **understand it:** three clouds per atom, one along each link, so each cloud belongs to exactly one link.

**step 1** · [open the talk here](../index.html#s17-1)

![Why the gap survives, step 1](img/s17-1.jpg)

now pick one atom. _(point at the violet one)_ Its three clouds talk to each other as well. Call that gamma. Three by three, all ones. The most it can do to any level is move it down by three gamma. _(point at the three numbers)_ Or not at all.

> **understand it:** the all-ones matrix has eigenvalues 3, 0, 0: the vector (1,1,1) gives 3, and anything whose entries add to zero gives 0. The diagonal ones are absorbed into α.

**step 2** · [open the talk here](../index.html#s17-2)

![Why the gap survives, step 2](img/s17-2.jpg)

add them up. The top level can come down by three gamma at most. The bottom one can't come up at all. _(point at the gap)_ Two beta minus three gamma has to stay empty. _(pause)_ Now look for the lattice in that. It isn't there. All it needs is that every atom has three links.

→ that part is solved. Here's the part that isn't.

> **understand it:** this is Weaire and Thorpe's result from 1971, made for amorphous silicon with four links (gap at least 2β − 4γ). The step from "each piece" to "the whole" is Weyl's inequality: adding a matrix whose eigenvalues lie between −3γ and 0 moves every level by something between −3γ and 0. Drag up or down to change γ: the gap closes at γ = 2β/3. What it leaves out: in real glass the links aren't all equal, so β and γ vary a little from place to place. That blurs the edges of the gap into tails (Urbach tails), and electrons in those tail states are trapped in one spot (Anderson localisation).

### 18. Which one is the glass? (1 min, from 17:30)

**step 0** · [open the talk here](../index.html#s18-0)

![Which one is the glass?, step 0](img/s18-0.jpg)

two boxes of the same atoms. One is a liquid. One is a glass. _(ask the room)_ Which one's the glass? Hands up for left. Hands up for right. _(wait for the hands, then click the box most of them picked)_

**step 1** · [open the talk here](../index.html#s18-1)

![Which one is the glass?, step 1](img/s18-1.jpg)

let's press play. I'm following nine atoms in each. _(let it run, about nine seconds; S slows it down)_

> **understand it:** a computer simulation, 400 atoms of two sizes in each box, same density. The left is at temperature 0.7 and the right at 0.2, in the model's units. Both clips cover the same stretch of time. Drag sideways to move through it.

**step 2** · [open the talk here](../index.html#s18-2)

![Which one is the glass?, step 2](img/s18-2.jpg)

left, liquid. Right, glass. _(look at what they picked)_ On the left everybody wanders off. On the right they just rattle.

**step 3** · [open the talk here](../index.html#s18-3)

![Which one is the glass?, step 3](img/s18-3.jpg)

so what's different about the arrangement? _(pause)_ Count the neighbours. Six point six. And six point six. As far as anyone can see from a photo, they're the same.

→ and the difference in how they move is enormous.

> **understand it:** neighbours counted out to the first dip in the spacing curve (1.45 atom widths). The cold box does have slightly sharper spacing: its first peak is 4.6 against 3.1. So "the same" means "far too similar to explain what happens next", which is how the field puts it: the relaxation time grows by many orders of magnitude while ordinary measures of structure change only modestly.

### 19. Why is glass solid? (1 min, from 18:30)

**step 0** · [open the talk here](../index.html#s19-0)

![Why is glass solid?, step 0](img/s19-0.jpg)

this is real glass, measured. At fifteen hundred degrees it pours like honey. Every step up this side is a hundred times thicker. _(ask the room)_ Now cool it down. Where does it turn solid? _(draw what they say, starting at the white dot; a click wipes it)_

> **understand it:** water would jump: runny at 1 degree, solid at minus 1. So a sudden step is a fair guess. You can skip the drawing and just advance.

**step 1** · [open the talk here](../index.html#s19-1)

![Why is glass solid?, step 1](img/s19-1.jpg)

_(let it climb past their line)_ No jump. No moment where it freezes. It just gets thicker, billions of times thicker, until we call it a solid. _(point at pitch)_ Pitch drips about once every ten years. This went past that long ago.

> **understand it:** NIST's reference glass 717a, a borosilicate. The curve is NIST's own fit. Certified from 932 to 1555 °C; the colder part is given for information only. 10^1.2 Pa·s at 1500 °C, 10^10.8 at 545 °C. Pitch is about 2.3 × 10⁸ Pa·s, from the pitch drop experiment. Drag along the graph to stop at any temperature.

**step 2** · [open the talk here](../index.html#s19-2)

![Why is glass solid?, step 2](img/s19-2.jpg)

so why? The arrangement barely changes, and it gets billions of times slower. _(pause)_ Nobody knows. There are several good theories, they disagree about the cause, and they all fit the data. Phil Anderson called it probably the deepest unsolved problem in solid state theory. That was 1995. It's still open.

→ so, back to where we started.

> **understand it:** Anderson shared the 1977 Nobel Prize for work on disordered solids and magnets; his line, in full, is "the deepest and most interesting unsolved problem in solid state theory is probably the theory of the nature of glass and the glass transition". The split is roughly whether there's a hidden phase transition to an "ideal glass" that you can never quite reach, or whether it's purely about motion getting jammed. A review from October 2026 (Pica Ciamarra, arXiv:2610.36071) says the theories "can all account reasonably well for the same relaxation data", so the work now is finding experiments and simulations that tell them apart. Counting from a runny liquid to the glass transition, the slowdown is about 14 orders of magnitude.

### 20. Same atom, different neighbours (0.5 min, from 19:30)

**step 0** · [open the talk here](../index.html#s20-0)

![Same atom, different neighbours, step 0](img/s20-0.jpg)

so, why does an atom's colour change when you put it in a solid? Because the electron feels everything around it. One small matrix did most of it: an average, and a link that splits it. Link atom to atom and you get bands. Link an atom to its cage and you get ten D q. _(point at the bottle)_ It even works with no lattice. We can tell you what colour glass is. We just can't tell you why it's solid.

**step 1** · [open the talk here](../index.html#s20-1)

![Same atom, different neighbours, step 1](img/s20-1.jpg)

same atom. Different neighbours. _(stop there)_ Thank you. Questions?

### 21. References

**step 0** · [open the talk here](../index.html#s21-0)

![References, step 0](img/s21-0.jpg)

Leave this up for questions, or jump back with T.

## Back pocket

### 22. Diamond, silicon, tin

**step 0** · [open the talk here](../index.html#s22-0)

![Diamond, silicon, tin, step 0](img/s22-0.jpg)

_(not in the running order: jump here with T if someone asks about real crystals)_

real crystals now. Diamond: atoms packed very close, and a huge gap, five and a half electronvolts. _(point at the coloured strip)_ Visible light doesn't have enough energy to cross it, so it goes straight through. Diamond is clear.

**step 1** · [open the talk here](../index.html#s22-1)

![Diamond, silicon, tin, step 1](img/s22-1.jpg)

silicon has the same arrangement of atoms, only spaced further apart. _(ask the room)_ Above or below the coloured strip? _(advance)_ Below. Every visible photon can cross. That's why a silicon chip is a grey mirror and a diamond is a window.

> **understand it:** silicon's gap is 1.12 eV at room temperature, in the infrared (1107 nm). All four crystals have the diamond structure and four outer electrons per atom.

**step 2** · [open the talk here](../index.html#s22-2)

![Diamond, silicon, tin, step 2](img/s22-2.jpg)

germanium, smaller still. And grey tin: the gap is gone.

→ jump back with T.

> **understand it:** here the gap is the fork itself. Each bond is a pair, with its two electrons in α − β, and the empty states start from α + β. Closer atoms, bigger β, bigger gap. (In the chain, closer atoms widen the bands and shrink the gap instead: which one wins depends on the crystal.) These are also different elements, so spacing isn't the only thing that changes. Gaps at 300 K: diamond 5.47, Si 1.12, Ge 0.66, α-Sn about 0 eV. Bond lengths 1.54, 2.35, 2.45, 2.81 Å.

### 23. Ruby as a pressure gauge

**step 0** · [open the talk here](../index.html#s23-0)

![Ruby as a pressure gauge, step 0](img/s23-0.jpg)

(not in the running order: jump here with T if someone asks what the red line is good for)

if the lattice sets the levels, then squeezing the lattice should move them. _(ask the room)_ So put a crumb of ruby between two diamonds and press.

**step 1** · [open the talk here](../index.html#s23-1)

![Ruby as a pressure gauge, step 1](img/s23-1.jpg)

the red line slides, smoothly, by an amount people have measured very carefully. _(let it run)_ So you shine a light in, read the colour of the glow, and that tells you the pressure. It's how a lot of high-pressure labs know what pressure they're at. _(drag it)_

→ jump back with T.

> **understand it:** Mao, Xu and Bell 1986: P = (A/B)[(λ/λ₀)^B − 1], A = 1904 GPa, B = 7.665 (fitted constants, not the B from the last slide), λ₀ = 694.24 nm, calibrated to 80 GPa. That's nearly 800,000 atmospheres. The line moves to the red, not the blue: squeezing makes chromium's electrons spread onto the oxygens, so they repel each other less and the spin flip gets cheaper. Meanwhile the colour bands move the other way, to higher energy.
