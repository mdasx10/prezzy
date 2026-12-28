# same atom, different colour: speaking guide

18 slides · 58 steps · planned 20:00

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

### 2. One atom, sharp levels (1.5 min, from 0:45)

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

### 3. Bring in a neighbour (1 min, from 2:15)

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

why two? The waves can meet in step, or out of step. In step, they add up in the middle. Out of step, they cancel there, and that costs energy.

→ that's the picture. The maths behind it is a two by two matrix, and we'll use it twice.

> **understand it:** these are the bonding and antibonding states. The pair is symmetric about its midpoint, so every state must be even or odd; the solver uses exactly that.

### 4. The two-by-two matrix (1.5 min, from 3:15)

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

### 5. From levels to bands (0.75 min, from 4:45)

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

### 6. The band is a cosine (1.5 min, from 5:30)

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

### 7. A line becomes a band (1 min, from 7:00)

**step 0** · [open the talk here](../index.html#s7-0)

![A line becomes a band, step 0](img/s07-0.jpg)

one atom, one jump, one line. Same as before.

**step 1** · [open the talk here](../index.html#s7-1)

![A line becomes a band, step 1](img/s07-1.jpg)

in the crystal the levels bend with k. And a photon can lift an electron but it can't really push it sideways, so k stays the same. The jump is straight up.

> **understand it:** the photon's own k is 2π/λ, about 0.003 per ångström here, against π/a = 0.63. That's a couple of hundred times smaller.

**step 2** · [open the talk here](../index.html#s7-2)

![A line becomes a band, step 2](img/s07-2.jpg)

so slide along k and the jump changes size. _(let it run)_ One line has become a whole range, and it starts at the smallest jump. _(point at the left edge)_ That's the gap. Anything below it goes straight through.

→ and that edge is something you can see with your own eyes.

> **understand it:** 3.79 eV at ka = π up to 6.98 eV at k = 0; the lone atom's line was at 5.08. The smallest jump here is vertical, a direct gap. Silicon's isn't, which is why it absorbs weakly near its edge. Drag sideways to move k.

### 8. Diamond, silicon, tin (0.75 min, from 8:00)

**step 0** · [open the talk here](../index.html#s8-0)

![Diamond, silicon, tin, step 0](img/s08-0.jpg)

real crystals now. Diamond: atoms packed very close, and a huge gap, five and a half electronvolts. _(point at the coloured strip)_ Visible light doesn't have enough energy to cross it, so it goes straight through. Diamond is clear.

**step 1** · [open the talk here](../index.html#s8-1)

![Diamond, silicon, tin, step 1](img/s08-1.jpg)

silicon has the same arrangement of atoms, only spaced further apart. _(ask the room)_ Above or below the coloured strip? _(advance)_ Below. Every visible photon can cross. That's why a silicon chip is a grey mirror and a diamond is a window.

> **understand it:** silicon's gap is 1.12 eV at room temperature, in the infrared (1107 nm). All four crystals have the diamond structure and four outer electrons per atom.

**step 2** · [open the talk here](../index.html#s8-2)

![Diamond, silicon, tin, step 2](img/s08-2.jpg)

germanium, smaller still. And grey tin: the gap is gone.

→ so overlap explains a lot. But it can't explain our ruby. Here's why.

> **understand it:** here the gap is the fork itself. Each bond is a pair, with its two electrons in α − β, and the empty states start from α + β. Closer atoms, bigger β, bigger gap. (In the chain, closer atoms widen the bands and shrink the gap instead: which one wins depends on the crystal.) These are also different elements, so spacing isn't the only thing that changes. Gaps at 300 K: diamond 5.47, Si 1.12, Ge 0.66, α-Sn about 0 eV. Bond lengths 1.54, 2.35, 2.45, 2.81 Å.

## One atom, many neighbours

### 9. One chromium, six oxygens (1.5 min, from 8:45)

**step 0** · [open the talk here](../index.html#s9-0)

![One chromium, six oxygens, step 0](img/s09-0.jpg)

in a ruby, only about one metal atom in a hundred is a chromium. They're strangers. Their waves never touch each other. So no chromium band, no smearing. _(pause)_ But something still changes the colour.

> **understand it:** drawn as a flat grid with 3 chromiums in 288 sites; the real lattice is three-dimensional. Mean separation at 1% is several site spacings, and the 3d orbital is compact. (Heavily doped ruby does show weak pair effects.)

**step 1** · [open the talk here](../index.html#s9-1)

![One chromium, six oxygens, step 1](img/s09-1.jpg)

zoom in on one. Each chromium is caged by six oxygens, and each oxygen is negative. The blue cloud is one of chromium's outer electrons, shaped like a four-leaf clover, and right now its leaves point straight at the oxygens. Negative next to negative. _(point at the right)_ So its energy goes up.

> **understand it:** the cloud is 2,600 points drawn from the actual d(x²−y²) probability; the two blues are the two signs of the wave. The dashed line is the energy the electron would have if the oxygens' charge were smeared evenly over a sphere.

**step 2** · [open the talk here](../index.html#s9-2)

![One chromium, six oxygens, step 2](img/s09-2.jpg)

same cloud, same oxygens. Just turn it. _(let it turn, then drag the slider)_ Now the leaves point between the oxygens, and the energy drops. _(point at the formula)_ Four oxygens around the circle, so it repeats four times. Remember the one and the five.

> **understand it:** exact for this orbital in a perfect octahedral field, with Dq as the unit of energy: +6 Dq pointing at the oxygens, −4 Dq pointing between. At in-between angles the cloud is a mixture of two orbitals and the curve is its average energy, not a level.

**step 3** · [open the talk here](../index.html#s9-3)

![One chromium, six oxygens, step 3](img/s09-3.jpg)

the difference between the best and worst direction has a name. Ten D q. It measures how hard the neighbours push.

→ so where do the one and the five come from? You've already solved it.

> **understand it:** the factor of 10 is a historical convention from the point-charge calculation. People also call it Δ, the crystal-field splitting. Nearly all of it in real oxides comes from orbital overlap with the oxygens rather than bare charge, but the 2-up, 3-down pattern is fixed by symmetry and comes out the same.

### 10. The same matrix again (1.25 min, from 10:15)

**step 0** · [open the talk here](../index.html#s10-0)

![The same matrix again, step 0](img/s10-0.jpg)

looking down from above now. In a lone atom the electron runs around the nucleus, one way or the other. Smooth rings, same energy. So write its wave as some of each. _(pause)_ Look familiar?

> **understand it:** these are the d states with angular momentum +2 and −2 about the vertical axis. The picture is the density seen from above, with the four oxygens in that plane; two more sit above and below.

**step 1** · [open the talk here](../index.html#s10-1)

![The same matrix again, step 1](img/s10-1.jpg)

it's the same matrix. One on the diagonal, five off it. Last time the link was two atoms overlapping. This time it's one atom, and the link is the oxygens. _(ask the room)_ So what are the energies?

> **understand it:** the off-diagonal element is ⟨+2|V|−2⟩. It picks out the part of V that goes like cos 4φ, which only four-fold neighbours can supply. Checked by summing six point charges directly: 1.000 and 5.000 Dq.

**step 2** · [open the talk here](../index.html#s10-2)

![The same matrix again, step 2](img/s10-2.jpg)

one plus five, one minus five. Six and minus four. _(let it run)_ Add the two rings and you get a standing wave that points at the oxygens. Subtract them, and it points between. Same trick as the two atoms.

→ that's two of chromium's five clouds. Here are all of them.

> **understand it:** e^(+2iφ) + e^(−2iφ) = 2cos 2φ, the d(x²−y²) shape, and the difference gives sin 2φ, which is d(xy). The other three don't mix: m = 0 sits at +6 Dq and m = ±1 at −4 Dq. Total: 6 + 6 − 4 − 4 − 4 = 0.

### 11. Five orbitals: two up, three down (1 min, from 11:30)

**step 0** · [open the talk here](../index.html#s11-0)

![Five orbitals: two up, three down, step 0](img/s11-0.jpg)

these are the five shapes that electron cloud can have. In a lone ion they all cost the same. _(point at the level)_

**step 1** · [open the talk here](../index.html#s11-1)

![Five orbitals: two up, three down, step 1](img/s11-1.jpg)

put the oxygens in. _(ask the room before you point)_ Which ones point straight at a neighbour? These two. They go up. The other three point between, and they go down.

> **understand it:** the pair is called e_g and the triplet t₂g. +6 Dq × 2 and −4 Dq × 3 add to zero: the average doesn't move, because a uniform push isn't what splits them.

**step 2** · [open the talk here](../index.html#s11-2)

![Five orbitals: two up, three down, step 2](img/s11-2.jpg)

chromium has three of these outer electrons. They take one low seat each.

> **understand it:** Cr³⁺ is 3d³. Hund's rule: three parallel spins in three different orbitals.

**step 3** · [open the talk here](../index.html#s11-3)

![Five orbitals: two up, three down, step 3](img/s11-3.jpg)

and here's the jump that makes the colour. A photon comes in, one electron goes from low to high. _(pause)_ In a lone chromium ion this gap is zero. The crystal made it.

→ so how big is that gap? We can work it out.

> **understand it:** the transition is ⁴A₂ → ⁴T₂ and its energy is exactly 10 Dq, even with electron repulsion included. A second band, ⁴A₂ → ⁴T₁, sits higher up in the violet.

### 12. How big is the gap? (1.75 min, from 12:30)

**step 0** · [open the talk here](../index.html#s12-0)

![How big is the gap?, step 0](img/s12-0.jpg)

treat the oxygens as six little charges of minus two, and add up Coulomb's law. _(point)_ Ruby's measured gap is up here: 2.24 electronvolts. Can six charges make that?

**step 1** · [open the talk here](../index.html#s12-1)

![How big is the gap?, step 1](img/s12-1.jpg)

the electron is close in, the oxygens are further out, so expand in r over a. The first piece is a constant: it lifts everything the same. The x, y and z pieces cancel, because the cage is symmetric. The first thing that can tell directions apart is fourth order.

> **understand it:** odd terms vanish by inversion. The quadratic term could only be x² + y² + z², and Coulomb potentials obey ∇²V = 0, so its coefficient is zero. The sixth-order term exists but averages to zero for d electrons, which only see up to fourth order. r⁴ over a⁵ is where the fifth power comes from.

**step 2** · [open the talk here](../index.html#s12-2)

![How big is the gap?, step 2](img/s12-2.jpg)

average that over chromium's electron and there's the gap. Fourth power of the electron's size, over the fifth power of the distance. Put the numbers in: _(pause)_ 0.54. We needed 2.24.

> **understand it:** ⟨r⁴⟩ = 4.23 bohr⁴ from a Hartree–Fock calculation of Cr³⁺, a = 1.965 Å = 3.713 bohr. (5/3) × 2 × 4.23 / 3.713⁵ = 0.0200 hartree = 0.54 eV.

**step 3** · [open the talk here](../index.html#s12-3)

![How big is the gap?, step 3](img/s12-3.jpg)

so how wrong is it? The size is off by a factor of four. But the slope is almost right: squeeze a ruby and the gap really does go like distance to the minus four and a half. The oxygens aren't points. Their electrons overlap with chromium's, and overlap splits levels too. That's our beta again.

→ take the measured gap, then. What colour does it make?

> **understand it:** 0.54/2.24 = 24%. In ligand-field theory each chromium orbital that points at the oxygens pairs up with an oxygen orbital in a two-by-two matrix with unequal diagonals, and the chromium-like state gets pushed up by roughly β²/(energy difference). The red line is drawn through ruby's measured point with the published exponent 4.5; it isn't a set of measurements over this whole range.

### 13. Turn the gap, change the colour (1.25 min, from 14:15)

**step 0** · [open the talk here](../index.html#s13-0)

![Turn the gap, change the colour, step 0](img/s13-0.jpg)

this is the visible spectrum, and the dark hills are what chromium eats. Emerald's gap is two electronvolts. Turn that into a wavelength, h c over the gap, and it eats orange, around 620. A second hill eats the violet. What's left in the valley is green. _(point at the disc)_ That disc is the computed colour of what gets through.

> **understand it:** a model, not a measured spectrum: two bell-shaped bands centred on the published band positions (620 and 429 nm), 3400 cm⁻¹ wide, in a thick stone. The disc is the light that survives, turned into a screen colour with the standard eye-response curves and scaled to full brightness.

**step 1** · [open the talk here](../index.html#s13-1)

![Turn the gap, change the colour, step 1](img/s13-1.jpg)

now make the gap twelve percent bigger. That's all. _(let it run)_ The hills slide, the green gets eaten, and the red opens up. _(pause)_ Emerald turns into ruby. _(drag the slider back and forth)_

→ great. So why is the gap bigger in ruby? There's an obvious answer, and it's wrong.

> **understand it:** 2.00 eV to 2.24 eV, or 16,130 to 18,070 cm⁻¹. Bands at 553 and 410 nm for ruby. In-between colours on the slider are what the model gives; real stones like alexandrite sit near the crossover and look green in daylight and red by candlelight.

### 14. The whole lattice (1.5 min, from 15:30)

**step 0** · [open the talk here](../index.html#s14-0)

![The whole lattice, step 0](img/s14-0.jpg)

the obvious answer: ruby's oxygens are closer, so they push harder. It's in a lot of textbooks. Then people measured the distances with X-rays. _(point)_ One point nine six five. One point nine seven five. The same, to within the error.

> **understand it:** EXAFS measurements, ±0.01 Å.

**step 1** · [open the talk here](../index.html#s14-1)

![The whole lattice, step 1](img/s14-1.jpg)

we know how the gap goes with distance, so check. That tiny difference, to the power four and a half: two percent. The colour change needs twelve. _(pause)_ The textbook answer is six times too small.

> **understand it:** 1.975/1.965 = 1.0051, to the 4.5 is 1.023, or 373 of the 1,940 cm⁻¹. The distances carry ±0.01 Å, so the true effect could be anywhere from about zero to 5%. Still nowhere near 12.

**step 2** · [open the talk here](../index.html#s14-2)

![The whole lattice, step 2](img/s14-2.jpg)

so take just the chromium and its six oxygens, at those distances, and calculate the gap. Ruby and emerald come out the same. This calculation says both stones should be the same colour. _(pause)_ So what's missing?

> **understand it:** density-functional calculation of the isolated CrO₆ cluster: 16,043 cm⁻¹ for ruby and 16,188 for emerald. It even has the order backwards.

**step 3** · [open the talk here](../index.html#s14-3)

![The whole lattice, step 3](img/s14-3.jpg)

everything else. The aluminiums, the silicons, the beryllium, all the oxygens further out. Add their electric field, and the two split apart. _(point at the sum)_ It's not the nearest neighbours. It's the sum over the whole lattice.

**step 4** · [open the talk here](../index.html#s14-4)

![The whole lattice, step 4](img/s14-4.jpg)

and here's what's measured. _(pause)_ That's why rubies are red.

→ that's a level that moves a lot. There's also one that hardly moves, and it's just as useful.

> **understand it:** García-Lastra and co-workers, 2005–2008. With the lattice field: 18,179 (ruby) and 15,739 (emerald); measured 18,070 and 16,130. In ruby the chromium sits at a site with no inversion or twofold symmetry, so the lattice field there is not zero; in emerald, symmetry makes it vanish at the chromium itself. Red spinel is a third case: emerald's site symmetry and nearly the same distance, yet it's red. The method gets the direction right there but overshoots (about 20,000 against a measured 18,520).

### 15. The line that barely moves (1.5 min, from 17:00)

**step 0** · [open the talk here](../index.html#s15-0)

![The line that barely moves, step 0](img/s15-0.jpg)

along the bottom, how hard the crystal pushes. Going up, the energy of the jump. Our colour-making jump rides straight up the diagonal: push harder, it costs more. Emerald here, ruby there.

**step 1** · [open the talk here](../index.html#s15-1)

![The line that barely moves, step 1](img/s15-1.jpg)

but there's another excited state. Here the electron doesn't move to a new cloud. It just flips its spin. Same shape, same direction, so the neighbours don't care. _(point at the formulas)_ Look for the crystal in the second one. There's no D q in it at all. _(point along the flat line)_

> **understand it:** 9B + 3C is the first-order result: 15,290 cm⁻¹ with ruby's B and C, against 14,403 measured. Mixing with higher states brings it down by 6% and leaves a very slight slope. This is ²E, still three electrons in the low orbitals. Computed by exact diagonalisation of all 120 three-electron states with repulsion (B = 610, C = 3267 cm⁻¹, fitted to ruby): it rises only 52 cm⁻¹ while the gap grows from 16,000 to 18,000. The dots are the measured lines, so emerald's sits slightly off a curve fitted to ruby.

**step 2** · [open the talk here](../index.html#s15-2)

![The line that barely moves, step 2](img/s15-2.jpg)

so the crystal moves one end of a jump and not the other. The hills moved by 67 nanometres between the two gems. The line moved by 11. _(pause)_ Both stones absorb different colours, but when they glow, they both glow deep red.

> **understand it:** after absorbing, the ion drops without light into ²E and gets stuck for milliseconds, because going home needs another spin flip. Then it emits at 694.3 nm (ruby) or about 683 nm (emerald). That long wait is what let Maiman build the first laser out of ruby in 1960.

**step 3** · [open the talk here](../index.html#s15-3)

![The line that barely moves, step 3](img/s15-3.jpg)

this is the same emerald from the first slide, in the dark, with a light shone in from the top. _(let them look)_ Green stone. Red glow.

→ that sharp red line turned out to be a measuring instrument.

> **understand it:** the Smithsonian's record has no caption for this photo. Reading the red cone as chromium's glow is my interpretation: it follows the beam, and emerald is known to fluoresce red at 680–683 nm. If you're asked, say so.

### 16. Ruby as a pressure gauge (0.75 min, from 18:30)

**step 0** · [open the talk here](../index.html#s16-0)

![Ruby as a pressure gauge, step 0](img/s16-0.jpg)

_(short on time? skip this slide)_

if the lattice sets the levels, then squeezing the lattice should move them. _(ask the room)_ So put a crumb of ruby between two diamonds and press.

**step 1** · [open the talk here](../index.html#s16-1)

![Ruby as a pressure gauge, step 1](img/s16-1.jpg)

the red line slides, smoothly, by an amount people have measured very carefully. _(let it run)_ So you shine a light in, read the colour of the glow, and that tells you the pressure. It's how a lot of high-pressure labs know what pressure they're at. _(drag it)_

→ so, back to the two stones.

> **understand it:** Mao, Xu and Bell 1986: P = (A/B)[(λ/λ₀)^B − 1], A = 1904 GPa, B = 7.665 (fitted constants, not the B from the last slide), λ₀ = 694.24 nm, calibrated to 80 GPa. That's nearly 800,000 atmospheres. The line moves to the red, not the blue: squeezing makes chromium's electrons spread onto the oxygens, so they repel each other less and the spin flip gets cheaper. Meanwhile the colour bands move the other way, to higher energy.

### 17. Same atom, different neighbours (0.5 min, from 19:15)

**step 0** · [open the talk here](../index.html#s17-0)

![Same atom, different neighbours, step 0](img/s17-0.jpg)

so, why does an atom's colour change inside a crystal? Because the electron feels everything around it. One small matrix did most of it: an average, and a link that splits it. Link atom to atom and you get bands. Link an atom to its cage and you get ten D q.

**step 1** · [open the talk here](../index.html#s17-1)

![Same atom, different neighbours, step 1](img/s17-1.jpg)

same atom. Different neighbours. _(stop there)_ Thank you. Questions?

### 18. References (0.25 min, from 19:45)

**step 0** · [open the talk here](../index.html#s18-0)

![References, step 0](img/s18-0.jpg)

Leave this up for questions, or jump back with T.
