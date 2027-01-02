// Ingredients: n label, f full name, c color, k shape, abv %, s sugar g/100ml, a acid g/100ml, b bitterness 0-3, w pigment weight, u unit for things not measured in ounces
const I = {
  gin:{n:'Gin',f:'gin',c:'#d3ebf0',k:'tall',t:'spirit',abv:45},
  vodka:{n:'Vodka',f:'vodka',c:'#edf0f7',k:'tall',t:'spirit',abv:40},
  rum:{n:'White rum',f:'white rum',c:'#f5ebc9',k:'tall',t:'spirit',abv:40},
  agedrum:{n:'Aged rum',f:'aged rum',c:'#b8632b',k:'squat',t:'spirit',abv:42},
  tequila:{n:'Tequila',f:'tequila',c:'#dfe9b4',k:'squat',t:'spirit',abv:40},
  mezcal:{n:'Mezcal',f:'mezcal',c:'#c3c9a6',k:'squat',t:'spirit',abv:45},
  bourbon:{n:'Bourbon',f:'bourbon',c:'#d57f28',k:'squat',t:'spirit',abv:45},
  rye:{n:'Rye',f:'rye',c:'#bd5820',k:'tall',t:'spirit',abv:48},
  cognac:{n:'Cognac',f:'cognac',c:'#a34423',k:'round',t:'spirit',abv:40},
  orange:{n:'Orange liqueur',f:'orange liqueur',c:'#ffb04a',k:'squat',t:'liqueur',abv:40,s:25},
  maraschino:{n:'Maraschino',f:'maraschino liqueur',c:'#f3d2dc',k:'tall',t:'liqueur',abv:32,s:35},
  chartreuse:{n:'Green Chartreuse',f:'green Chartreuse',c:'#a9ca38',k:'round',t:'liqueur',abv:55,s:25,b:.5},
  yellowchar:{n:'Yellow Chartreuse',f:'yellow Chartreuse',c:'#e9d22f',k:'round',t:'liqueur',abv:43,s:31,b:.3},
  benedictine:{n:'Bénédictine',f:'Bénédictine',c:'#c98a2b',k:'round',t:'liqueur',abv:40,s:24.5,b:.2},
  heering:{n:'Cherry Heering',f:'Cherry Heering',c:'#7d0f2b',k:'squat',t:'liqueur',abv:24,s:35,w:2},
  elderflower:{n:'Elderflower',f:'elderflower liqueur',c:'#f0e27c',k:'round',t:'liqueur',abv:20,s:22},
  coffee:{n:'Coffee liqueur',f:'coffee liqueur',c:'#331a15',k:'squat',t:'liqueur',abv:20,s:36,b:1,w:3},
  campari:{n:'Campari',f:'Campari',c:'#e5142e',k:'tall',t:'bitter',abv:24,s:24,b:3,w:3},
  aperol:{n:'Aperol',f:'Aperol',c:'#ff5c22',k:'tall',t:'bitter',abv:11,s:23,b:1.2,w:2},
  amaro:{n:'Amaro',f:'amaro',c:'#54231c',k:'round',t:'bitter',abv:30,s:20,b:1.8,w:2},
  sweetverm:{n:'Sweet vermouth',f:'sweet vermouth',c:'#84202e',k:'tall',t:'vermouth',abv:16.5,s:16,a:.6,b:.4,w:1.6},
  dryverm:{n:'Dry vermouth',f:'dry vermouth',c:'#ebe19a',k:'tall',t:'vermouth',abv:17.5,s:3,a:.6,b:.3},
  lemon:{n:'Lemon',f:'lemon juice',c:'#ffe044',k:'citrus',t:'juice',s:1.6,a:6},
  lime:{n:'Lime',f:'lime juice',c:'#bfe063',k:'citrus',t:'juice',s:1.6,a:6},
  grapefruit:{n:'Grapefruit',f:'grapefruit juice',c:'#ff9088',k:'citrus',t:'juice',s:10.4,a:2.4,b:.4,mild:1},
  pineapple:{n:'Pineapple',f:'pineapple juice',c:'#ffce2b',k:'jar',t:'juice',s:13,a:.8},
  simple:{n:'Simple syrup',f:'simple syrup',c:'#fbf5e8',k:'jar',t:'sweet',s:61.5},
  honey:{n:'Honey syrup',f:'honey syrup',c:'#f2a51f',k:'jar',t:'sweet',s:61},
  agave:{n:'Agave syrup',f:'agave syrup',c:'#e3b660',k:'jar',t:'sweet',s:61},
  grenadine:{n:'Grenadine',f:'grenadine',c:'#d5154f',k:'jar',t:'sweet',s:61,w:2.5},
  aromatic:{n:'Aromatic bitters',f:'aromatic bitters',c:'#6b2015',k:'dasher',t:'accent',u:['dash','dashes'],b:.25},
  orangebit:{n:'Orange bitters',f:'orange bitters',c:'#dc731e',k:'dasher',t:'accent',u:['dash','dashes'],b:.15},
  cherrybit:{n:'Cherry bitters',f:'cherry bitters',c:'#a3152f',k:'dasher',t:'accent',u:['dash','dashes'],b:.15},
  chocbit:{n:'Chocolate bitters',f:'chocolate bitters',c:'#4a281b',k:'dasher',t:'accent',u:['dash','dashes'],b:.2},
  absinthe:{n:'Absinthe',f:'absinthe',c:'#c5e58a',k:'mister',t:'accent',u:['spritz','spritzes'],b:.1},
  mint:{n:'Mint',f:'mint',c:'#35a869',k:'leaf',t:'accent',u:['sprig','sprigs']},
  basil:{n:'Basil',f:'basil',c:'#4c8f38',k:'leaf',t:'accent',u:['sprig','sprigs']},
  cucumber:{n:'Cucumber',f:'cucumber',c:'#a3d79d',k:'slice',t:'accent',u:['slice','slices']},
  ginger:{n:'Fresh ginger',f:'fresh ginger',c:'#e8c67f',k:'slice',t:'accent',u:['slice','slices']}
};

// How two things get on: 3 a classic match, 2 good, 1 dull, 0 a fight. Unlisted pairs count as 1.3.
const PAIRS = `
gin lemon 2 Lemon lifts gin's citrus peel without covering the juniper.
gin lime 3 Lime sharpens gin and keeps it dry. That is the whole idea of a gimlet.
gin elderflower 3 Both are floral, so elderflower reads as more gin, not as sugar.
gin maraschino 3 Maraschino's cherry-pit funk hooks onto juniper. See the Aviation and the Last Word.
gin chartreuse 3 Two piles of herbs, one sweet and one dry. They stack instead of competing.
gin campari 3 Gin's dry spice stands up to Campari where a soft spirit would vanish.
gin dryverm 3 Dry vermouth stretches gin's herbs without adding sweetness.
gin sweetverm 2 Vermouth gives lean gin some body and spice.
gin honey 3 Honey rounds off juniper's edges and adds a floral note of its own.
gin cucumber 3 Cucumber cools the pine in gin and makes it taste cleaner.
gin basil 3 Basil's peppery green side sits right beside juniper.
gin mint 2 Mint and juniper are both cooling. Add lime and you have a Southside.
gin orangebit 3 Many gins are made with orange peel, so orange bitters just turn it up.
gin grapefruit 2 Grapefruit's pith echoes gin's dryness.
gin aperol 2 Aperol adds orange and a light bitterness without taking over.
gin orange 2 Orange liqueur picks up the citrus peel already in gin.
gin coffee 0 Coffee's roast buries juniper and turns it medicinal.
gin pineapple 1 Pineapple is loud and gin's herbs get lost under it.
vodka coffee 3 Vodka stays out of the way and lets the coffee be the drink.
vodka elderflower 2 Vodka is a blank page, so the elderflower does all the talking.
vodka cucumber 3 A quiet spirit is the only kind that lets cucumber be heard.
vodka basil 2 Vodka carries basil cleanly with nothing in the way.
vodka mint 2 Vodka lets mint stay bright.
vodka ginger 3 Ginger supplies the bite that vodka lacks.
vodka orange 2 This is the backbone of a Cosmopolitan.
vodka lemon 2 Clean and simple, though vodka brings no flavor of its own.
vodka lime 2 Clean and simple, though vodka brings no flavor of its own.
vodka grapefruit 2 A Greyhound: the juice does the work.
vodka sweetverm 1 Vodka gives vermouth nothing to push against.
rum lime 3 Lime cuts the grassy sweetness of cane. The oldest good idea in rum.
rum mint 3 Mint and cane are both green and sweet. Hence the mojito.
rum pineapple 3 Rum already carries fruity esters that taste of pineapple.
rum honey 2 Honey deepens a light rum. Cuba's canchánchara runs on it.
rum maraschino 3 Maraschino adds a dry, nutty edge to rum. Hemingway's daiquiri used it.
rum grapefruit 3 Grapefruit's bitterness keeps rum from going soft.
rum grenadine 2 Pomegranate and cane make a bright, simple pair.
rum dryverm 2 Dry vermouth pulls light rum in a crisp direction, as in El Presidente.
rum orange 2 Orange liqueur rounds rum without hiding it.
rum lemon 1 It works, but lime has the bite that rum wants.
agedrum lime 3 Lime wakes up the molasses.
agedrum pineapple 3 Caramel and pineapple taste of the same cooked sugar.
agedrum campari 3 Molasses is one of the few things as loud as Campari.
agedrum coffee 3 Molasses and roasted coffee share the same dark, burnt-sugar notes.
agedrum aromatic 3 Clove and cinnamon in the bitters land on rum's barrel spice.
agedrum amaro 2 Amaro dries out rum's caramel.
agedrum sweetverm 2 Swap rum into a Manhattan and it still holds together.
agedrum ginger 3 Ginger's heat cuts through molasses.
agedrum honey 2 Rich on rich. It needs acid to stay awake.
agedrum orange 3 Orange and aged rum anchor the Mai Tai.
agedrum elderflower 1 Elderflower is too delicate for molasses.
tequila lime 3 Lime meets the vegetal side of agave head on.
tequila orange 3 Orange sweetens agave without dulling it. That is a margarita.
tequila agave 3 Same plant twice, so the sweetness disappears into the spirit.
tequila grapefruit 3 Grapefruit's bitter edge is a natural fit for agave's green pepper.
tequila campari 2 Campari gives tequila a bitter backbone, as in a Rosita.
tequila aperol 2 Aperol's orange suits agave and stays light.
tequila cucumber 3 Both are green and fresh, so they blur together well.
tequila ginger 2 Ginger meets tequila's pepper.
tequila basil 2 Basil brings out the green side of agave.
tequila pineapple 3 Ripe pineapple softens agave's bite.
tequila elderflower 2 Elderflower brings out the floral side of a good blanco.
tequila lemon 1 It works, but lime matches agave far better.
tequila chartreuse 2 Chartreuse's herbs push tequila somewhere wilder.
tequila sweetverm 1 Sweet vermouth tends to flatten blanco tequila. Aged tequila handles it.
tequila coffee 1 Better with an aged tequila than a blanco.
mezcal campari 3 Smoke and bitterness each keep the other in check.
mezcal lime 3 Acid lifts the smoke so it reads as fresh, not ashy.
mezcal pineapple 3 It tastes like grilled pineapple.
mezcal aperol 3 Aperol's orange brightens smoke. Naked and Famous is built on it.
mezcal chartreuse 3 Smoke and alpine herbs are both loud, and they meet as equals.
mezcal agave 3 Same plant twice, so the sweetness disappears into the spirit.
mezcal sweetverm 2 Vermouth's dried fruit gives smoke something to sit on.
mezcal amaro 2 Dark herbs and smoke make a slow, serious drink.
mezcal grapefruit 3 Bitter pith cleans up after the smoke.
mezcal ginger 2 Heat and smoke, like a barbecue.
mezcal honey 2 Honey rounds the smoke off.
mezcal elderflower 1 The smoke wipes out the flowers.
mezcal aromatic 2 Baking spice calms the smoke.
mezcal cucumber 2 Cucumber puts the fire out a little.
bourbon lemon 3 Lemon cuts straight through vanilla and corn.
bourbon honey 3 Honey and barrel vanilla are close cousins.
bourbon mint 3 Mint gives sweet bourbon some air. That is a julep.
bourbon aromatic 3 Clove and cinnamon pick out bourbon's barrel spice.
bourbon orangebit 2 Orange brightens the caramel.
bourbon sweetverm 3 Dried fruit against vanilla: a softer Manhattan.
bourbon campari 3 Bourbon's sweetness cushions Campari, so the bitterness feels warm.
bourbon amaro 3 Amaro dries out bourbon's caramel.
bourbon aperol 3 Light bitter orange against vanilla, as in a Paper Plane.
bourbon ginger 3 Ginger's heat wakes up the corn sweetness.
bourbon coffee 2 Vanilla and roast are an easy after-dinner match.
bourbon orange 2 Orange and vanilla get along, though it can run sweet.
bourbon lime 1 Lime turns a little harsh against oak. Lemon is the better sour here.
bourbon cucumber 0 Oak flattens cucumber until it tastes like water.
bourbon grapefruit 2 Grapefruit and honey turn bourbon into a Brown Derby.
bourbon elderflower 1 Oak talks over the flowers.
rye sweetverm 3 Rye's pepper keeps vermouth from going jammy. That is a Manhattan.
rye aromatic 3 Spice on spice.
rye amaro 3 Rye is dry enough to carry something dark and bitter.
rye maraschino 3 A little cherry-pit funk against pepper, as in a Red Hook.
rye lemon 2 Drier and spikier than bourbon with lemon.
rye chartreuse 3 Pepper and alpine herbs. Neither one backs down.
rye campari 3 Rye pushes back hard enough to keep Campari honest.
rye dryverm 2 Dry on dry. It needs something like Campari or maraschino to fill it out.
rye grenadine 2 Pomegranate softens rye's edges, as in a Ward Eight.
rye elderflower 0 Rye's pepper runs the flowers over.
rye cucumber 0 Rye's pepper and cucumber have nothing to say to each other.
rye honey 2 Honey smooths out the spice.
rye lime 1 Lime turns a little harsh against oak. Lemon is the better sour here.
rye orangebit 2 Orange peel lightens the spice.
rye coffee 2 Roast suits rye's dry spice.
cognac orange 3 Grape and orange have been together since the Sidecar.
cognac lemon 3 Lemon keeps cognac's dried fruit from feeling heavy.
cognac aromatic 3 Bitters bring out the barrel spice.
cognac sweetverm 2 Grape on grape: plush and wine-like.
cognac chartreuse 2 Herbs give soft cognac a spine.
cognac amaro 2 Amaro adds the grip that cognac lacks.
cognac coffee 3 Dried fruit and roast. A natural nightcap.
cognac honey 2 Soft on soft. It needs lemon to stay awake.
cognac mint 2 Mint was in juleps with cognac before bourbon took over.
cognac cucumber 0 Cucumber turns watery beside cognac's dried fruit.
cognac grenadine 2 Red fruit on grape. Add lemon to keep it lively.
cognac maraschino 2 A small amount adds cherry-pit depth.
cognac pineapple 2 Pineapple brightens cognac's dried fruit.
cognac ginger 2 Ginger warms up the dried fruit.
cognac lime 1 It works, but lemon is gentler on the grape.
campari sweetverm 3 Vermouth's sugar and spice fill in behind Campari's bitterness.
campari pineapple 3 Pineapple's sugar tames Campari and the bitterness trims the pineapple.
campari grapefruit 2 Bitter with bitter. Watch the sugar.
campari dryverm 2 Lean and bitter. It wants a rich spirit.
campari coffee 2 Roast and bitter orange are better friends than they sound.
campari elderflower 1 Campari tramples the flowers.
campari lime 2 Acid makes Campari taste brighter.
campari lemon 2 Acid makes Campari taste brighter.
amaro lemon 2 Lemon lifts the dark herbs.
amaro aperol 3 One dark, one light. Together they cover the whole bitter range.
amaro cucumber 0 Amaro erases cucumber completely.
amaro sweetverm 2 Both bring dark herbs. Go easy or it turns to cough syrup.
amaro coffee 2 Bitter roots and roast are an after-dinner pair.
aperol lemon 2 Lemon gives Aperol the edge it needs.
aperol lime 2 Lime gives Aperol the edge it needs.
aperol chartreuse 2 Sweet orange against sharp herbs.
chartreuse lime 3 Lime is what turns Chartreuse from heavy to electric.
chartreuse maraschino 3 Herbs and cherry pit. Half of a Last Word.
chartreuse pineapple 3 Pineapple softens the herbs into something tropical.
chartreuse sweetverm 2 Rich and herbal, as in a Bijou.
chartreuse lemon 2 Lemon trims the sugar and leaves the herbs.
chartreuse mint 2 There may well be mint in the bottle already.
chartreuse coffee 1 Two big flavors with no common ground.
elderflower lemon 3 Lemon keeps elderflower from tasting like perfume.
elderflower lime 2 Lime keeps elderflower crisp.
elderflower cucumber 3 Both are light and green, and neither shouts.
elderflower dryverm 3 Dry vermouth has a floral side that elderflower draws out.
elderflower grapefruit 3 Bitter pith gives the flowers an outline.
elderflower coffee 0 Coffee flattens the flowers.
elderflower mint 2 A garden in a glass.
elderflower basil 2 Peppery basil stops the flowers from going sweet.
coffee lemon 0 Sharp citrus makes coffee taste sour and thin.
coffee lime 0 Sharp citrus makes coffee taste sour and thin.
coffee grapefruit 0 Bitter juice and bitter roast pile up with nothing to soften them.
coffee cucumber 0 The roast wipes cucumber out.
coffee sweetverm 2 Dried fruit and roast.
coffee aromatic 2 Baking spice suits roast.
coffee orangebit 3 Orange peel on espresso. An old trick that works.
coffee orange 2 Orange and roast, like good chocolate.
sweetverm lime 0 Sharp lime usually makes sweet vermouth taste thin and metallic.
sweetverm lemon 1 Citrus tends to thin vermouth out. Stir this kind of drink instead.
sweetverm aromatic 3 Bitters tighten up vermouth's sweetness.
sweetverm maraschino 2 Dried fruit and cherry. Keep the maraschino small.
sweetverm orangebit 2 Orange lifts the dried fruit.
dryverm orangebit 3 The old martini standard.
dryverm lemon 1 Vermouth mostly disappears next to lemon juice.
dryverm maraschino 2 A dash of funk in a dry frame.
maraschino lime 2 Lime cuts the syrupy side.
maraschino lemon 2 Lemon cuts the syrupy side.
maraschino grapefruit 3 Bitter juice and cherry pit, as in Hemingway's daiquiri.
orange lime 2 Double citrus: peel and juice.
orange lemon 2 Double citrus: peel and juice.
honey lemon 3 Everyone's grandmother knew this one.
honey ginger 3 Honey carries ginger's heat and slows it down.
honey grapefruit 2 Honey smooths out bitter pith.
honey lime 2 Honey rounds lime out.
lemon ginger 3 Ginger adds heat where lemon adds bite.
lemon basil 3 Basil gives lemon a savory edge.
lemon mint 2 Fresh and simple.
lime mint 3 Two kinds of cool.
lime ginger 3 Ginger makes lime feel hotter and brighter.
lime cucumber 3 Lime gives cucumber the outline it lacks.
lemon cucumber 2 Lemon gives cucumber an outline.
lime pineapple 3 Pineapple is short on acid, and lime supplies it.
lemon pineapple 2 Pineapple is short on acid, and lemon supplies it.
lime agave 2 Agave syrup is clean, so lime stays bright.
lime grenadine 2 Tart fruit on tart fruit.
lemon grenadine 2 Tart fruit on tart fruit.
lime grapefruit 2 Lime adds the acid that grapefruit is missing.
lemon grapefruit 2 Lemon adds the acid that grapefruit is missing.
pineapple mint 2 Mint keeps pineapple from feeling heavy.
pineapple coffee 1 Interesting on paper. Usually muddy in the glass.
gin yellowchar 3 Honeyed herbs over juniper. With orange bitters it is an Alaska.
gin benedictine 2 Bénédictine's honey and spice give dry gin a warm middle.
gin heering 2 Cherry and juniper sit under every Singapore Sling.
gin absinthe 3 Anise sharpens gin's herbs. One spritz is enough.
gin cherrybit 1 The cherry mostly gets lost behind juniper.
gin chocbit 0 Cocoa drags gin's bright herbs into the mud.
vodka yellowchar 2 Vodka leaves the honey and herbs in plain view.
vodka heering 1 The cherry has nothing to lean on and just tastes sweet.
vodka chocbit 1 Without some roast or oak beside it, the cocoa tastes dusty.
rum yellowchar 2 Honeyed herbs turn a light rum sour into something stranger.
rum absinthe 2 A little anise makes rum and lime taste colder.
rum benedictine 2 Honey and spice suit cane.
agedrum yellowchar 2 Honey and herbs settle easily into molasses.
agedrum benedictine 3 Honey, baking spice and barrel all pull the same way.
agedrum heering 3 Dark cherry and molasses taste like fruitcake.
agedrum chocbit 3 Cocoa picks up the burnt-sugar side of the rum.
agedrum cherrybit 2 Cherry brightens the molasses.
agedrum absinthe 2 A trace of anise is an old tiki trick with dark rum.
tequila yellowchar 3 Honey and herbs round agave's pepper without hiding it.
tequila benedictine 1 The baking spice sits on top of blanco tequila. Mezcal wears it better.
tequila heering 1 Heavy cherry smothers a blanco.
tequila chocbit 2 Cacao and agave are old neighbors.
tequila absinthe 1 Anise and green pepper crowd each other.
mezcal yellowchar 3 Honey softens smoke. This is the pair inside a Naked and Famous.
mezcal benedictine 3 Honey and spice settle the smoke down.
mezcal heering 2 Smoked cherries.
mezcal chocbit 3 Smoke and cacao, like a good mole.
mezcal cherrybit 2 A little cherry gives the smoke some fruit.
mezcal absinthe 1 Smoke and anise both want to be the loudest thing in the glass.
bourbon benedictine 3 Honey and baking spice are already in the barrel. Bénédictine turns them up.
bourbon yellowchar 2 Honey ties the herbs to bourbon's vanilla.
bourbon heering 3 Cherry and vanilla. It is the garnish, promoted.
bourbon cherrybit 3 All the cherry of the garnish and none of the syrup.
bourbon chocbit 3 Vanilla, oak and cocoa are practically a dessert.
bourbon absinthe 1 Anise can bully bourbon's vanilla. Rye takes it better.
rye benedictine 3 Honeyed spice against pepper. That is a Monte Carlo.
rye yellowchar 3 Honey and herbs against pepper, as in a Greenpoint.
rye heering 3 Dark cherry fills in rye's lean middle, as in Remember the Maine.
rye absinthe 3 Anise lifts rye's pepper. That is a Sazerac.
rye cherrybit 3 Cherry softens the pepper without adding sugar.
rye chocbit 3 Cocoa and rye spice taste like dark bread.
cognac benedictine 3 Honeyed herbs on dried fruit. B&B has been sold by the bottle for decades.
cognac yellowchar 3 Honey and herbs give cognac a lift without roughening it.
cognac heering 2 Cherry on grape. Rich, so keep it small.
cognac absinthe 3 The first Sazeracs were probably poured this way.
cognac chocbit 2 Cocoa suits the dried fruit.
cognac cherrybit 2 Cherry brightens the dried fruit.
yellowchar lemon 3 Lemon trims the honey and leaves the herbs standing.
yellowchar lime 3 Lime does for yellow Chartreuse what it does for green.
yellowchar aperol 3 Honeyed herbs and bitter orange. Half of a Naked and Famous.
yellowchar campari 2 Honey takes the sting out of Campari.
yellowchar orangebit 3 Orange peel cuts the honey, as in an Alaska.
yellowchar dryverm 2 Dry vermouth keeps the honey in check.
yellowchar sweetverm 2 Herbs on herbs. It wants a dry spirit under it.
yellowchar grapefruit 2 Bitter pith balances the honey.
yellowchar pineapple 2 Soft and tropical, with herbs at the edges.
yellowchar coffee 1 The roast covers the honey.
yellowchar honey 2 It already tastes of honey, so pour less of both.
benedictine lemon 2 Lemon keeps the honey from sitting heavy.
benedictine lime 1 Lime's edge jars with the baking spice. Lemon is gentler.
benedictine sweetverm 3 Dried fruit and honeyed spice, as in a Vieux Carré.
benedictine dryverm 3 Dry vermouth stretches the herbs and calms the sugar.
benedictine aromatic 3 Bitters keep the honey honest.
benedictine absinthe 3 Honey and anise. Together they carry the Chrysanthemum.
benedictine pineapple 2 Honeyed spice on ripe fruit, as in a Singapore Sling.
benedictine coffee 2 Spice and roast after dinner.
heering lemon 2 Lemon cuts the syrupy side of the cherry.
heering lime 2 Lime cuts the syrupy side of the cherry.
heering pineapple 2 Cherry and pineapple, as in a Singapore Sling.
heering sweetverm 3 Dark fruit on dark fruit, with enough herbs to stay grown-up.
heering absinthe 2 A spritz of anise stops cherry from tasting like candy.
heering chocbit 3 Black Forest cake.
heering coffee 2 Cherry and roast. Watch the sugar.
heering campari 2 Bitter orange gives the cherry some spine.
heering amaro 2 Dark herbs dry out the cherry.
heering aromatic 3 Clove and cinnamon make cherry taste baked.
heering cucumber 0 Cherry and cucumber pull in opposite directions.
heering elderflower 1 Heavy fruit flattens the flowers.
cherrybit sweetverm 3 Cherry deepens vermouth's dried fruit.
cherrybit lemon 2 Tart cherry without the syrup.
cherrybit lime 2 Tart cherry without the syrup.
cherrybit maraschino 2 Two sides of the same fruit.
cherrybit chocbit 3 Black Forest cake, by the dash.
cherrybit amaro 2 A little fruit in a dark drink.
chocbit coffee 3 Cocoa makes coffee taste more like coffee.
chocbit campari 2 Dark chocolate and bitter orange.
chocbit sweetverm 3 Cocoa slides under vermouth's dried fruit.
chocbit orange 3 Chocolate orange, and just as easy to like.
chocbit amaro 2 Bitter on bitter, with some roundness.
chocbit lime 0 Sharp lime makes cocoa taste chalky.
chocbit lemon 1 Citrus and cocoa rarely meet in the middle.
chocbit cucumber 0 Cocoa and cucumber have nothing in common.
absinthe lime 2 A little anise makes lime feel colder.
absinthe lemon 3 Lemon opens anise up. A Corpse Reviver No. 2 depends on it.
absinthe sweetverm 2 Anise wakes up vermouth's darker herbs.
absinthe dryverm 3 Anise and dry vermouth are old partners.
absinthe chartreuse 2 Loud herbs with loud herbs. One spritz, no more.
absinthe pineapple 2 A trace of anise keeps pineapple from cloying.
absinthe aromatic 2 Anise and clove. A classic base coat for rye.
absinthe elderflower 1 Anise walks all over the flowers.
absinthe coffee 1 It can work, but it often tastes like cough drops.
absinthe cucumber 2 Cucumber cools the anise.
absinthe mint 2 Two cooling herbs in one breath.
`.trim().split('\n').reduce((m, l) => { const [a, b, s, ...t] = l.split(' '); m[[a, b].sort().join('+')] = [+s, t.join(' '), a, b]; return m; }, {});
const pairOf = (a, b) => PAIRS[[a, b].sort().join('+')];

const CLASSICS = [
  ['Daiquiri',[['rum',2],['lime',.75],['simple',.75]],'A sour starts at 2 spirit, ¾ sour, ¾ sweet. Memorize that and you can improvise all night.'],
  ['Gimlet',[['gin',2],['lime',.75],['simple',.75]],'Same shape as a daiquiri. Change the spirit and the frame still stands.'],
  ['Southside',[['gin',2],['lime',.75],['simple',.75],['mint',1]],'Herbs add aroma, not balance. The 2, ¾, ¾ stays put.'],
  ["Bee's Knees",[['gin',2],['lemon',.75],['honey',.75]],'Swapping the syrup changes the flavor, not the amount.'],
  ['Whiskey Sour',[['bourbon',2],['lemon',.75],['simple',.75]],'Brown spirit, lemon. Clear spirit, lime. Break it when you have a reason.'],
  ['Gold Rush',[['bourbon',2],['lemon',.75],['honey',.75]],'One swap from a whiskey sour, and it tastes like a new drink.'],
  ['Margarita',[['tequila',2],['orange',.75],['lime',.75],['agave',.25]],'A liqueur has under half the sugar of syrup. Alone against ¾ sour, it needs a little help.'],
  ['Sidecar',[['cognac',2],['orange',.75],['lemon',.75],['simple',.25]],'Same frame as a margarita: liqueur first, then ¼ of syrup to close the gap.'],
  ['Last Word',[['gin',.75],['chartreuse',.75],['maraschino',.75],['lime',.75]],'Equal parts works when two liqueurs share the job of sweetening one sour.'],
  ['Naked and Famous',[['mezcal',.75],['yellowchar',.75],['aperol',.75],['lime',.75]],'Take the Last Word frame, swap the spirit and one liqueur, and you have invented something.'],
  ['Paper Plane',[['bourbon',.75],['aperol',.75],['amaro',.75],['lemon',.75]],'Bitter liqueurs carry sugar too. Two of them can balance ¾ of lemon with no syrup.'],
  ['Jungle Bird',[['agedrum',1.5],['campari',.75],['pineapple',1.5],['lime',.5],['simple',.25]],'Pineapple brings sugar but almost no acid. It still needs lime, and less syrup than you think.'],
  ['Hemingway Daiquiri',[['rum',2],['lime',.75],['grapefruit',.5],['maraschino',.5],['simple',.25]],'Grapefruit is a weak sour. Keep the lime.'],
  ['Elderflower Gin Sour',[['gin',2],['lemon',.75],['elderflower',.75],['simple',.25]],'Elderflower liqueur has about a third of the sugar in syrup. Count it that way.'],
  ['Penicillin, unsmoked',[['bourbon',2],['lemon',.75],['honey',.75],['ginger',2]],'Fresh ginger brings heat but no sugar, so the syrup stays where it was.'],
  ['Old Fashioned',[['bourbon',2],['simple',.25],['aromatic',2]],'With no sour in the glass, ¼ oz of syrup is plenty for 2 oz of spirit.'],
  ['Rum Old Fashioned',[['agedrum',2],['simple',.25],['aromatic',2]],'Any aged spirit works here: 2 oz, ¼ sweet, 2 dashes.'],
  ['Manhattan',[['rye',2],['sweetverm',1],['aromatic',2]],'Spirit and vermouth, 2 to 1. The vermouth is the sweetener.'],
  ['Black Manhattan',[['rye',2],['amaro',1],['aromatic',1]],'Amaro can stand in for vermouth ounce for ounce.'],
  ['Martini',[['gin',2.5],['dryverm',.5],['orangebit',1]],'The one great drink that is meant to be dry. Vermouth is seasoning here.'],
  ['Negroni',[['gin',1],['campari',1],['sweetverm',1]],'Equal parts holds because strong, bitter and sweet each get one vote.'],
  ['Mezcal Negroni',[['mezcal',1],['campari',1],['sweetverm',1]],'If the frame is sturdy, you can swap the spirit and keep the numbers.'],
  ['Boulevardier',[['bourbon',1.5],['campari',1],['sweetverm',1]],'A richer spirit can take a bigger share.'],
  ['Old Pal',[['rye',1.5],['campari',.75],['dryverm',.75]],'Dry vermouth makes a Negroni leaner, so hold the bitter back and let the spirit lead.'],
  ['Red Hook',[['rye',2],['sweetverm',.5],['maraschino',.25]],'Maraschino is loud. A quarter ounce changes the whole drink.'],
  ['Greenpoint',[['rye',2],['yellowchar',.5],['sweetverm',.5],['aromatic',1]],'Split one modifier into two halves and you get depth for free.'],
  ['Bijou',[['gin',1.5],['chartreuse',.75],['sweetverm',.75],['orangebit',1]],'Strong liqueurs can share the vermouth slot.'],
  ['Sazerac',[['rye',2],['simple',.25],['aromatic',3],['absinthe',1]],'An old fashioned with one loud smell added. Absinthe goes on the glass, not in the count.'],
  ['Monte Carlo',[['rye',2],['benedictine',.5],['aromatic',2]],'A liqueur can replace the syrup in an old fashioned. Double the pour, since it has under half the sugar.'],
  ['Vieux Carré',[['rye',1],['cognac',1],['sweetverm',1],['benedictine',.25],['aromatic',2]],'Split the spirit in two and the numbers still add up to a Manhattan.'],
  ['Remember the Maine',[['rye',2],['sweetverm',.75],['heering',.25],['absinthe',1]],'Trade a little of the vermouth for cherry and a Manhattan gets darker, not sweeter.'],
  ['Alaska',[['gin',2.25],['yellowchar',.5],['orangebit',1]],'A strong, honeyed liqueur can stand where the vermouth goes in a martini.'],
  ['Black Russian',[['vodka',2],['coffee',.75]],'Coffee liqueur is very sweet. Under an ounce does it.'],
  ['Revolver',[['bourbon',2],['coffee',.5],['orangebit',2]],'Treat coffee liqueur like flavored syrup: small pour, big effect.']
].map(([name, p, rule]) => ({ name, p, rule }));

// More known drinks, only for telling whether something made in open bar is new. Recipes are trimmed to what the shelf has.
const KNOWN = `
Kamikaze: vodka 1.5, orange .75, lime .75
Lemon Drop: vodka 2, orange .5, lemon .75, simple .5
Vodka Gimlet: vodka 2, lime .75, simple .75
Greyhound: vodka 1.5, grapefruit 2.5
White Lady: gin 2, orange .75, lemon .75
Aviation: gin 2, maraschino .5, lemon .75, simple .25
Pegu Club: gin 2, orange .75, lime .5, aromatic 1, orangebit 1
Eastside: gin 2, lime .75, simple .75, mint 1, cucumber 2
Gin Basil Smash: gin 2, lemon .75, simple .75, basil 2
Fitzgerald: gin 2, lemon .75, simple .75, aromatic 2
Jasmine: gin 1.5, campari .25, orange .25, lemon .75
Lucien Gaudin: gin 1.5, orange .5, campari .5, dryverm .5
Final Ward: rye .75, chartreuse .75, maraschino .75, lemon .75
Closing Argument: mezcal .75, chartreuse .75, maraschino .75, lime .75
Division Bell: mezcal 1, aperol .75, maraschino .5, lime .75
Siesta: tequila 1.5, campari .25, grapefruit .5, lime .5, simple .5
Tommy's Margarita: tequila 2, lime .75, agave .5
Mezcal Margarita: mezcal 2, orange .75, lime .75, agave .25
Silver Monk: tequila 2, yellowchar .75, lime .75, simple .25, mint 1, cucumber 2
Matador: tequila 1.5, pineapple 1.5, lime .5
Brown Derby: bourbon 2, grapefruit 1, honey .5
Blinker: rye 2, grapefruit 1, grenadine .25
Scofflaw: rye 1.5, dryverm 1, lemon .75, grenadine .75
Algonquin: rye 1.5, dryverm .75, pineapple .75
Whiskey Smash: bourbon 2, lemon .75, simple .75, mint 2
Mint Julep: bourbon 2, simple .25, mint 2
Between the Sheets: cognac 1, rum 1, orange 1, lemon .75
Champs-Élysées: cognac 2, chartreuse .5, lemon .75, simple .25, aromatic 1
Honeysuckle: rum 2, lime .75, honey .75
Mojito: rum 2, lime .75, simple .75, mint 2
Bacardi Cocktail: rum 2, lime .75, grenadine .5
Mary Pickford: rum 1.5, pineapple 1.5, maraschino .25, grenadine .25
El Presidente: rum 1.5, dryverm .75, orange .25, grenadine .25
Daisy de Santiago: rum 1.5, lime .75, simple .5, yellowchar .5
Oaxaca Old Fashioned: tequila 1.5, mezcal .5, agave .25, aromatic 2
Tequila Old Fashioned: tequila 2, agave .25, aromatic 2
Mezcal Old Fashioned: mezcal 2, agave .25, aromatic 2
Brandy Old Fashioned: cognac 2, simple .25, aromatic 2
Improved Whiskey Cocktail: rye 2, maraschino .25, simple .25, aromatic 2, absinthe 1
Fancy Free: bourbon 2, maraschino .5, aromatic 1, orangebit 1
Toronto: rye 2, amaro .25, simple .25, aromatic 2
Hunter: rye 2, heering .75
Vodka Martini: vodka 2.5, dryverm .5
Fifty-Fifty Martini: gin 1.5, dryverm 1.5, orangebit 1
Obituary: gin 2, dryverm .25, absinthe 1
Tuxedo No. 2: gin 2.25, dryverm .5, maraschino .25, orangebit 2, absinthe 1
Puritan: gin 1.75, dryverm .5, yellowchar .25, orangebit 1
Martinez: gin 1.5, sweetverm 1.5, maraschino .25, aromatic 2
Hanky Panky: gin 1.5, sweetverm 1.5, amaro .25
Perfect Manhattan: rye 2, sweetverm .5, dryverm .5, aromatic 2
Brooklyn: rye 2, dryverm .75, maraschino .25, amaro .25
Cobble Hill: rye 2, dryverm .5, amaro .5, cucumber 2
Preakness: rye 1.5, sweetverm .75, benedictine .25, aromatic 1
De La Louisiane: rye 1.5, sweetverm .75, benedictine .75, aromatic 3, absinthe 1
Saratoga: rye 1, cognac 1, sweetverm 1, aromatic 2
Harvard: cognac 1.5, sweetverm 1, aromatic 2
Metropole: cognac 1.5, dryverm 1.5, aromatic 1, orangebit 1
Palmetto: agedrum 1.5, sweetverm 1.5, orangebit 2
Cardinale: gin 1.5, campari .75, dryverm .75
Contessa: gin 1, aperol 1, dryverm 1
Aperol Negroni: gin 1, aperol 1, sweetverm 1
Kingston Negroni: agedrum 1, campari 1, sweetverm 1
Tequila Negroni: tequila 1, campari 1, sweetverm 1
Rosita: tequila 1.5, campari .5, sweetverm .5, dryverm .5, aromatic 1
Left Hand: bourbon 1.5, campari .75, sweetverm .75, chocbit 2
`.trim().split('\n').map(l => { const [name, p] = l.split(': '); return { name, p: p.split(', ').map(x => { const [id, q] = x.split(' '); return [id, +q]; }) }; });

// The quick reference. of is the classic whose pours are drawn, so the numbers always match the ones the game scores against.
const BASICS = {
  tell: [['Lemon or lime', 'Sour'], ['Vermouth, no bitter liqueur', 'Manhattan or martini'], ['Vermouth and a bitter liqueur', 'Negroni'], ['Lots of bubbles', 'Highball'], ['None of those', 'Old fashioned']],
  frames: [
    { n: 'Sour', of: 'Daiquiri', r: '2 spirit, ¾ sour, ¾ sweet', t: 'Sweetening with a liqueur? Pour ¾ of it and add ¼ syrup.', eg: 'Whiskey sour, gimlet, margarita, sidecar' },
    { n: 'Old fashioned', of: 'Old Fashioned', r: '2 spirit, ¼ syrup, 2 dashes bitters', t: 'Trade the syrup for ½ liqueur and you have a new drink.', eg: 'Sazerac, Monte Carlo' },
    { n: 'Manhattan and martini', of: 'Manhattan', r: '2 spirit, 1 vermouth, 2 dashes bitters', t: 'A dry martini is the same idea with less vermouth: 2½ gin, ½ dry vermouth.', eg: 'Black Manhattan, Vieux Carré' },
    { n: 'Negroni', of: 'Negroni', r: '1 spirit, 1 bitter liqueur, 1 sweet vermouth', t: 'Think of it as a bittersweet Manhattan. Whiskey can take 1½.', eg: 'Mezcal Negroni, Boulevardier' },
    { n: 'Highball', r: '2 spirit, 4 to 6 of something fizzy', t: 'Build it over ice in a tall glass. You cannot pour one here, because this bar has no soda.', eg: 'Gin and tonic, whiskey soda' }
  ],
  facts: [
    ['Same sweetness', '¼ oz syrup, ½ oz liqueur and 1 oz sweet vermouth are about equal.'],
    ['Syrup', 'Simple syrup here is equal parts sugar and water.'],
    ['Lemon or lime', 'Brown spirit, lemon. Clear spirit, lime. Break it when you have a reason.'],
    ['Grapefruit', 'A weak sour. If it is the only one, pour 1½ to 2 oz and hold the syrup to ¼.'],
    ['Shake or stir', 'Shake anything with juice. Stir the rest.'],
    ['Size', 'Most drinks come to about 3 oz before ice.'],
    ['Metric', '¼ oz is 7.5 ml. 1 oz is 30 ml.']
  ]
};

// g is the kind of drink: sour, old (fashioned), manhattan (or martini) or negroni. dealNight uses it to mix up the night.
const ROUNDS = [
  // fix: the amounts are wrong
  {id:'f1',k:'fix',g:'sour',t:'This daiquiri came back.',n:'Daiquiri',p:[['rum',2],['lime',1],['simple',.25]]},
  {id:'f2',k:'fix',g:'manhattan',t:'This Manhattan came back.',n:'Manhattan',p:[['rye',3],['sweetverm',.25],['aromatic',2]]},
  {id:'f3',k:'fix',g:'old',t:'This old fashioned came back.',n:'Old Fashioned',p:[['bourbon',2],['simple',.75],['aromatic',2]]},
  {id:'f4',k:'fix',g:'sour',t:'This margarita came back.',n:'Margarita',p:[['tequila',1.5],['orange',.75],['lime',1.25],['agave',.25]]},
  {id:'f5',k:'fix',g:'sour',t:'This whiskey sour came back.',n:'Whiskey Sour',p:[['bourbon',1.5],['lemon',.5],['simple',1.25]]},
  {id:'f6',k:'fix',g:'negroni',t:'This Negroni came back.',n:'Negroni',p:[['gin',.75],['campari',2],['sweetverm',.5]]},
  {id:'f7',k:'fix',g:'sour',t:'This Last Word came back.',n:'Last Word',p:[['gin',.75],['chartreuse',.75],['maraschino',1.75],['lime',.75]]},
  {id:'f8',k:'fix',g:'sour',t:"This Bee's Knees came back.",n:"Bee's Knees",p:[['gin',3],['lemon',.5],['honey',.25]]},
  {id:'f9',k:'fix',g:'sour',t:'This gimlet came back.',n:'Gimlet',p:[['gin',1],['lime',1.25],['simple',1.25]]},
  {id:'f10',k:'fix',g:'manhattan',t:'This Vieux Carré came back.',n:'Vieux Carré',p:[['rye',.75],['cognac',.75],['sweetverm',1],['benedictine',1.25],['aromatic',2]]},
  {id:'f11',k:'fix',g:'manhattan',t:'This Alaska came back.',n:'Alaska',p:[['gin',1.75],['yellowchar',1.5],['orangebit',1]]},
  {id:'f12',k:'fix',g:'sour',t:'This Naked and Famous came back.',n:'Naked and Famous',p:[['mezcal',.75],['yellowchar',.5],['aperol',.5],['lime',1.25]]},
  {id:'f13',k:'fix',g:'old',t:'This Monte Carlo came back.',n:'Monte Carlo',p:[['rye',1.5],['benedictine',1.75],['aromatic',2]]},
  {id:'f14',k:'fix',g:'old',t:'This Sazerac came back.',n:'Sazerac',p:[['rye',1],['simple',.5],['aromatic',3],['absinthe',1]]},
  {id:'f15',k:'fix',g:'old',t:'This Revolver came back.',n:'Revolver',p:[['bourbon',1.5],['coffee',1.25],['orangebit',2]]},
  {id:'f16',k:'fix',g:'manhattan',t:'This Remember the Maine came back.',n:'Remember the Maine',p:[['rye',1.5],['sweetverm',.5],['heering',1],['absinthe',1]]},
  {id:'f17',k:'fix',g:'negroni',t:'This Boulevardier came back.',n:'Boulevardier',p:[['bourbon',.75],['campari',2],['sweetverm',.75]]},
  {id:'f18',k:'fix',g:'negroni',t:'This mezcal Negroni came back.',n:'Mezcal Negroni',p:[['mezcal',.5],['campari',.5],['sweetverm',2.25]]},
  {id:'f19',k:'fix',g:'negroni',t:'This Old Pal came back.',n:'Old Pal',p:[['rye',.75],['campari',1.75],['dryverm',.5]]},
  // finish: something is missing
  {id:'c1',k:'finish',g:'sour',t:'Rum and lime are in. Finish it.',n:'Rum and lime',p:[['rum',2],['lime',.75]],s:['simple','honey','sweetverm','mint','coffee','maraschino','grenadine','aromatic']},
  {id:'c2',k:'finish',g:'manhattan',t:'Rye and bitters are in. Finish it.',n:'Rye and bitters',p:[['rye',2],['aromatic',2]],s:['sweetverm','benedictine','simple','cucumber','amaro','elderflower','maraschino','dryverm']},
  {id:'c3',k:'finish',g:'sour',t:'Gin and lemon are in. Finish it.',n:'Gin and lemon',p:[['gin',2],['lemon',.75]],s:['honey','coffee','elderflower','simple','sweetverm','basil','amaro','cucumber']},
  {id:'c4',k:'finish',g:'sour',t:'Tequila and lime are in. Finish it.',n:'Tequila and lime',p:[['tequila',2],['lime',.75]],s:['orange','agave','sweetverm','coffee','cucumber','grapefruit','elderflower','ginger']},
  {id:'c5',k:'finish',g:'negroni',t:'Mezcal and Campari are in. Finish it.',n:'Mezcal and Campari',p:[['mezcal',1],['campari',1]],s:['sweetverm','agave','elderflower','dryverm','coffee','cucumber','simple','aromatic']},
  {id:'c6',k:'finish',g:'sour',t:'Gin, lime and maraschino are in. Finish it.',n:'Gin, lime, maraschino',p:[['gin',.75],['lime',.75],['maraschino',.75]],s:['chartreuse','sweetverm','coffee','amaro','simple','honey','mint','dryverm']},
  {id:'c7',k:'finish',g:'old',t:'Two ounces of bourbon. Finish it without citrus.',n:'Bourbon without citrus',p:[['bourbon',2]],s:['aromatic','simple','cucumber','sweetverm','honey','coffee','orangebit','elderflower'],need:{sour:false}},
  {id:'c8',k:'finish',g:'sour',t:'Cognac and lemon are in. Finish it.',n:'Cognac and lemon',p:[['cognac',2],['lemon',.75]],s:['orange','simple','coffee','honey','cucumber','sweetverm','chartreuse','aromatic']},
  {id:'c9',k:'finish',g:'sour',t:'Bourbon, Aperol and lemon are in. Finish it.',n:'Bourbon, Aperol, lemon',p:[['bourbon',.75],['aperol',.75],['lemon',.75]],s:['amaro','coffee','dryverm','cucumber','honey','elderflower','lime','mint']},
  {id:'c10',k:'finish',g:'sour',t:'Aged rum, pineapple and Campari are in. Finish it.',n:'Rum, pineapple, Campari',p:[['agedrum',1.5],['pineapple',1.5],['campari',.75]],s:['lime','simple','coffee','elderflower','sweetverm','cucumber','ginger','dryverm']},
  {id:'c11',k:'finish',g:'old',t:'Rye and Bénédictine are in. Finish it.',n:'Rye and Bénédictine',p:[['rye',2],['benedictine',.25]],s:['aromatic','sweetverm','coffee','elderflower','cucumber','heering','absinthe','simple']},
  {id:'c12',k:'finish',g:'sour',t:'Mezcal, Aperol and lime are in. Finish it.',n:'Mezcal, Aperol, lime',p:[['mezcal',.75],['aperol',.75],['lime',.75]],s:['yellowchar','chocbit','sweetverm','benedictine','coffee','agave','heering','elderflower']},
  {id:'c13',k:'finish',g:'manhattan',t:'Gin and yellow Chartreuse. Finish it without citrus.',n:'Gin and yellow Chartreuse',p:[['gin',2],['yellowchar',.25]],s:['orangebit','dryverm','lemon','coffee','chocbit','sweetverm','absinthe','heering'],need:{sour:false}},
  {id:'c14',k:'finish',g:'old',t:'Bourbon and Cherry Heering are in. Finish it.',n:'Bourbon and cherry',p:[['bourbon',2],['heering',.25]],s:['chocbit','sweetverm','cucumber','coffee','elderflower','aromatic','simple','orangebit']},
  {id:'c15',k:'finish',g:'old',t:'Aged rum and chocolate bitters are in. Finish it.',n:'Rum and chocolate',p:[['agedrum',2],['chocbit',1]],s:['simple','coffee','benedictine','orange','heering','cucumber','elderflower','aromatic']},
  {id:'c16',k:'finish',g:'manhattan',t:'Cognac and sweet vermouth are in. Finish it.',n:'Cognac and vermouth',p:[['cognac',1.5],['sweetverm',.75]],s:['rye','aromatic','benedictine','cherrybit','cucumber','elderflower','maraschino','coffee']},
  {id:'c17',k:'finish',g:'manhattan',t:'Gin and dry vermouth are in. Finish it.',n:'Gin and dry vermouth',p:[['gin',2],['dryverm',.5]],s:['orangebit','elderflower','absinthe','maraschino','coffee','chocbit','benedictine','sweetverm']},
  {id:'c18',k:'finish',g:'negroni',t:'Campari and sweet vermouth are in. Pick the spirit.',n:'Campari and vermouth',p:[['campari',1],['sweetverm',1]],s:['gin','mezcal','bourbon','agedrum','vodka','coffee','cucumber','simple']},
  {id:'c19',k:'finish',g:'negroni',t:'Rye and Campari are in. Finish it.',n:'Rye and Campari',p:[['rye',1.5],['campari',.75]],s:['dryverm','sweetverm','cucumber','elderflower','heering','simple','chocbit','aromatic']},
  {id:'c20',k:'finish',g:'negroni',t:'Bourbon and amaro are in. Finish it.',n:'Bourbon and amaro',p:[['bourbon',1.5],['amaro',.75]],s:['sweetverm','aperol','campari','cucumber','elderflower','cherrybit','honey','dryverm']},
  // make: an order and an empty glass. h says in plain words what need checks, so change them together.
  {id:'m1',k:'make',g:'sour',t:'Gin, tart and floral.',n:'Tart, floral gin',need:{base:['gin'],any:['elderflower','honey'],sour:true},s:['gin','lemon','lime','elderflower','simple','honey','cucumber','coffee','campari','sweetverm']},
  {id:'m2',k:'make',g:'negroni',t:'Bitter mezcal, without citrus.',n:'Bitter mezcal',need:{base:['mezcal'],any:['campari','amaro'],sour:false},s:['mezcal','campari','sweetverm','amaro','aromatic','lime','elderflower','simple','coffee','agave']},
  {id:'m3',k:'make',g:'sour',t:'Aged rum, tart and tropical.',n:'Tropical rum',need:{base:['agedrum'],any:['pineapple'],sour:true},s:['agedrum','pineapple','lime','simple','campari','ginger','sweetverm','coffee','elderflower','honey']},
  {id:'m4',k:'make',g:'sour',t:'A whiskey sour, but not the usual one.',h:'The usual one is whiskey, lemon and simple syrup.',n:'Unusual whiskey sour',need:{base:['bourbon','rye'],any:['honey','ginger','aperol','amaro','mint','elderflower','chartreuse'],sour:true},s:['bourbon','rye','lemon','lime','honey','simple','ginger','aperol','amaro','mint','elderflower','cucumber']},
  {id:'m5',k:'make',g:'old',t:'Something dark for after dinner.',h:'The customer does not want citrus.',n:'After dinner',need:{base:['agedrum','bourbon','rye','cognac'],any:['coffee','amaro'],sour:false},s:['cognac','agedrum','rye','coffee','amaro','orangebit','aromatic','chocbit','heering','lemon','elderflower','simple']},
  {id:'m6',k:'make',g:'sour',t:'Tequila, sour and a little bitter.',n:'Sour, bitter tequila',need:{base:['tequila'],any:['grapefruit','campari','aperol'],sour:true},s:['tequila','lime','grapefruit','campari','aperol','agave','sweetverm','coffee','cucumber','orange']},
  {id:'m7',k:'make',g:'sour',t:'Tart vodka that tastes like a garden.',n:'Garden vodka',need:{base:['vodka'],any:['cucumber','basil','mint','elderflower'],sour:true},s:['vodka','lemon','lime','simple','elderflower','cucumber','basil','mint','coffee','amaro']},
  {id:'m8',k:'make',g:'manhattan',t:'Like a martini, but softer.',h:'The customer does not want citrus.',n:'Soft martini',need:{base:['gin','vodka'],any:['dryverm'],also:['elderflower','maraschino','orange','chartreuse'],sour:false},s:['gin','vodka','dryverm','elderflower','maraschino','orangebit','orange','lemon','coffee','amaro']},
  {id:'m9',k:'make',g:'manhattan',t:'Rye, full of herbs, without citrus.',n:'Herbal rye',need:{base:['rye'],any:['chartreuse','yellowchar','benedictine','amaro'],sour:false},s:['rye','chartreuse','yellowchar','benedictine','amaro','sweetverm','aromatic','maraschino','lime','cucumber','elderflower','simple']},
  {id:'m10',k:'make',g:'old',t:'Cherry and chocolate, without citrus.',n:'Cherry and chocolate',need:{base:['bourbon','rye','agedrum','cognac','mezcal'],any:['heering','cherrybit'],also:['chocbit'],alsoMsg:'The cherry is there. The order wanted chocolate too.',sour:false},s:['bourbon','agedrum','cognac','heering','cherrybit','chocbit','sweetverm','coffee','lemon','elderflower','simple','cucumber']},
  {id:'m11',k:'make',g:'old',t:'Strong, stirred, with a whiff of absinthe.',h:'A stirred drink has no citrus in it.',n:'A whiff of absinthe',need:{base:['rye','cognac','gin'],any:['absinthe'],sour:false},s:['rye','cognac','gin','absinthe','aromatic','simple','benedictine','dryverm','sweetverm','lemon','coffee','elderflower']},
  {id:'m12',k:'make',g:'sour',t:'Tequila or mezcal, sour, with honeyed herbs.',n:'Honeyed agave sour',need:{base:['tequila','mezcal'],any:['yellowchar','benedictine'],sour:true},s:['tequila','mezcal','lime','lemon','yellowchar','benedictine','aperol','agave','pineapple','coffee','sweetverm','chocbit']},
  {id:'m13',k:'make',g:'negroni',t:'A Negroni without the gin.',n:'Negroni without gin',need:{base:['mezcal','bourbon','rye','agedrum'],any:['campari'],also:['sweetverm'],alsoMsg:'The Campari is there. The order wanted sweet vermouth too.'},s:['mezcal','bourbon','rye','agedrum','campari','sweetverm','aperol','coffee','chocbit','orangebit','elderflower','simple']},
  {id:'m14',k:'make',g:'negroni',t:'A Negroni with Aperol instead of Campari.',n:'Aperol Negroni',need:{base:['gin'],any:['aperol'],also:['sweetverm','dryverm'],alsoMsg:'The Aperol is there. The order wanted vermouth too.'},s:['gin','aperol','sweetverm','dryverm','orangebit','elderflower','yellowchar','coffee','cucumber','simple']},
  {id:'m15',k:'make',g:'negroni',t:'Aged rum, dark and bitter.',n:'Bitter rum',need:{base:['agedrum'],any:['campari']},s:['agedrum','campari','sweetverm','coffee','chocbit','aromatic','orange','elderflower','cucumber','simple']},
  {id:'m16',k:'make',g:'manhattan',t:'A Manhattan with two spirits.',n:'Two-spirit Manhattan',need:{base:['rye'],any:['cognac'],also:['sweetverm'],alsoMsg:'Both spirits are there. The order wanted sweet vermouth too.'},s:['rye','cognac','sweetverm','aromatic','benedictine','maraschino','absinthe','coffee','elderflower','cucumber']},
  {id:'m17',k:'make',g:'manhattan',t:'A Manhattan with cherry.',n:'Cherry Manhattan',need:{base:['rye','bourbon'],any:['heering','maraschino','cherrybit'],also:['sweetverm'],alsoMsg:'The cherry is there. The order wanted sweet vermouth too.'},s:['rye','bourbon','sweetverm','heering','maraschino','cherrybit','aromatic','absinthe','cucumber','elderflower']},
  {id:'m18',k:'make',g:'old',t:'An old fashioned without whiskey.',n:'Old fashioned without whiskey',need:{base:['agedrum','cognac','mezcal'],any:['aromatic','chocbit','orangebit'],also:['simple','honey','agave','benedictine','elderflower'],alsoMsg:'The bitters are there. An old fashioned needs something sweet too.'},s:['agedrum','cognac','mezcal','simple','honey','agave','benedictine','aromatic','chocbit','orangebit','cucumber','elderflower']},
  {id:'m19',k:'make',g:'old',t:'An old fashioned without syrup.',n:'Old fashioned without syrup',need:{base:['bourbon','rye'],any:['benedictine','heering','maraschino','coffee','orange','elderflower'],also:['aromatic','orangebit','chocbit'],alsoMsg:'The liqueur is there. The order wanted bitters too.'},s:['bourbon','rye','benedictine','heering','maraschino','coffee','orange','elderflower','aromatic','orangebit','chocbit','cucumber']}
];

// a drink that came back must stay the same drink
for (const r of ROUNDS) if (r.k === 'fix') { const ids = r.p.map(e => e[0]); r.s = ids; r.need = { all: ids, sour: ids.includes('lemon') || ids.includes('lime') }; }

// Six drinks: two sours and at least one of every other kind. The same kind never comes up twice in a row.
// seen lists the orders already played, oldest first, so the ones you have not had come first.
function dealNight(seen, last = []) {
  const mix = a => { for (let i = a.length; i > 1;) { const j = Math.floor(Math.random() * i--); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const rest = ['old', 'manhattan', 'negroni'], ids = [], first = !seen.length && !last.length;
  let kinds;
  do kinds = mix(['sour', 'sour', ...rest, mix([...rest])[0]]); while (kinds.some((g, i) => g === kinds[i + 1]) || (first && kinds[0] !== 'sour'));
  ['fix', 'fix', 'finish', 'finish', 'make', 'make'].forEach((k, i) => {
    const all = ROUNDS.filter(r => r.k === k && r.g === kinds[i]), other = all.filter(r => !last.includes(r.id));
    ids.push(first && !i ? 'f1' : mix(other.length ? other : all).sort((a, b) => seen.indexOf(a.id) - seen.indexOf(b.id))[0].id);
  });
  return ids;
}

// You can pour more of what is already in the glass, so it is on the shelf as well.
const shelfOf = r => r.k === 'finish' ? [...r.p.map(e => e[0]), ...r.s] : r.s;
const floorOf = r => r.k === 'finish' ? Object.fromEntries(r.p) : {};

// The line under the order. It is empty when the order says enough by itself.
const HOW = {
  fix: 'The ingredients are right and the amounts are wrong. Tap a bottle to pour ¼ oz. Tap a layer to take ¼ oz out.',
  finish: 'Add anything on the shelf. You cannot take out what was already in the glass.',
  bar: 'There is no order to fill. Use any bottles you like.'
};
function howOf(r) {
  const how = r.h || HOW[r.k] || '';
  if (r.k !== 'finish' || !r.need || r.need.sour !== false) return how;
  const cit = r.s.filter(id => I[id].k === 'citrus').map(id => I[id].n.toLowerCase()).join(' and ');
  return cit ? how.replace('on the shelf', 'on the shelf except ' + cit) : how;
}

const isSpirit = id => I[id].t === 'spirit';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const FR = { 0: '', .25: '¼', .5: '½', .75: '¾' };
const oz = v => { const w = Math.floor(v + 1e-6), f = Math.round((v - w) * 4) / 4; return (w || '') + FR[f] || '0'; };
const amt = (id, v) => I[id].u ? v + ' ' + I[id].u[v === 1 ? 0 : 1] : oz(v) + ' oz';

// Sugar, acid and alcohol after ice. The dilution curves are Dave Arnold's, from Liquid Intelligence.
function measure(d) {
  let v = 0, al = 0, s = 0, a = 0, b = 0, juice = 0;
  for (const [id, q] of d) { const g = I[id]; b += (g.b || 0) * q; if (g.u) { v += .02 * q; continue; } v += q; al += (g.abv || 0) / 100 * q; s += (g.s || 0) * q; a += (g.a || 0) * q; if (g.t === 'juice') juice += g.a * q; }
  // Only juice makes a sour. Vermouth has a little acid too, but a big pour of it is still a stirred drink.
  const p = v ? al / v : 0, sour = juice >= 1.2;
  const dil = sour ? -1.567 * p * p + 1.742 * p + .203 : -1.21 * p * p + 1.246 * p + .145;
  const V = v * (1 + dil) || 1, m = { v, sour, abv: al / V * 100, sugar: s / V, acid: a / V, bitter: b / V };
  const has = x => d.some(e => e[0] === x);
  const over = (x, lo, hi, w) => x < lo ? (x - lo) / w : x > hi ? (x - hi) / w : 0;
  if (sour) {
    // Grapefruit has under half the acid of lemon or lime, plus sugar of its own. When it does most of the souring, the drink can be sweeter, stronger and less tart. k runs from 0 to 1.
    const k = clamp(2 * d.reduce((t, [id, q]) => t + (I[id].mild ? I[id].a * q : 0), 0) / a - 1, 0, 1), to = (x, y) => x + (y - x) * k;
    m.mild = k > 0;
    m.sw = Math.log(Math.max(.5, (s - 3 * b) / a)); m.swLo = Math.log(6.2); m.swHi = Math.log(to(11.2, 17));
    m.x = over(m.sw, m.swLo, m.swHi, .42);
    m.stLo = 12.8; m.stHi = to(20.8, 24); m.y = over(m.abv, m.stLo, m.stHi, 2.6);
    m.i = over(m.acid, to(.62, .44), 1.15, .17);
  } else {
    m.sw = m.sugar - 5 * m.bitter; m.swLo = has('dryverm') ? .1 : 2; m.swHi = has('dryverm') ? 5 : 6; 
    m.x = over(m.sw, m.swLo, m.swHi, 1.9);
    m.stLo = 18; m.stHi = 31; m.y = over(m.abv, m.stLo, m.stHi, 3.2); m.i = 0;
  }
  m.z = Math.max(0, (m.bitter - .95) / .25);
  return m;
}
function judge(d, need) {
  const m = measure(d), ids = d.map(e => e[0]), notes = [];
  const small = Math.max(0, (2.25 - m.v) / .6);
  const bal = Math.exp(-(m.x ** 2 + m.y ** 2 + m.i ** 2 + m.z ** 2 + small ** 2));
  for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) { const p = pairOf(ids[i], ids[j]); if (p) notes.push(p); }
  const link = id => { let best = id === 'simple' || id === 'agave' ? 2.2 : 1.3; for (const o of ids) if (o !== id) { const p = pairOf(id, o); if (p && p[0] > best) best = p[0]; } return best; };
  const others = ids.filter(id => !isSpirit(id));
  let pair = others.length ? others.reduce((t, id) => t + link(id), 0) / others.length / 3 : .3;
  if (need && need.all && !need.all.every(b => ids.includes(b))) return { m, score: 5, fault: 'miss', miss: 'You poured out something this drink cannot do without.', notes, clashes: [] };
  const clashes = notes.filter(p => p[0] === 0);
  pair = clamp(pair - .4 * clashes.length - .08 * notes.filter(p => p[0] === 1).length - .1 * Math.max(0, ids.length - 6), 0, 1);
  const q = clamp((pair - .2) / .68, 0, 1);
  let miss = '';
  if (need) {
    if (need.base && !need.base.some(b => ids.includes(b))) miss = 'The order asked for ' + need.base.map(b => I[b].f).join(' or ') + '.';
    else if (need.sour === false && m.sour) miss = 'The customer did not want citrus, and there is enough in here to make it a sour.';
    else if (need.sour === true && !m.sour) miss = ids.some(id => I[id].mild) ? 'The order wanted something tart. Grapefruit is a weak sour, so pour more of it or add lemon or lime.' : 'The order wanted something tart, and there is not enough sour juice in here.';
    else if (need.any && !need.any.some(b => ids.includes(b))) miss = 'Nothing in the glass answers the order. Look for ' + need.any.slice(0, 3).map(b => I[b].f).join(', ') + '.';
    else if (need.also && !need.also.some(b => ids.includes(b))) miss = need.alsoMsg || 'That is a straight martini. The order wanted something to soften it.';
  }
  if (!ids.some(isSpirit)) miss = miss || 'There is no base spirit in here, so nothing holds it up.';
  const score = Math.round(100 * bal * (.5 + .5 * q) * (miss ? .45 : 1));
  // name the biggest problem
  const F = [[Math.abs(m.x), m.x < 0 ? (m.sour ? 'sharp' : 'dry') : 'sticky'], [Math.abs(m.y), m.y < 0 ? 'thin' : 'hot'], [Math.abs(m.i) * .9, m.i < 0 ? 'hot' : 'sharpjuice'], [m.z, 'bitter'], [small, 'small']].sort((a, b) => b[0] - a[0])[0];
  let fault = miss ? 'miss' : others.length === 0 ? 'bare' : F[0] > .32 ? F[1] : clashes.length ? 'clash' : score < 88 ? 'polite' : '';
  return { m, score, fault, miss, notes: notes.sort((a, b) => b[0] - a[0]), clashes };
}
// best single change to the glass
function bestFix(d, shelf, floor, need) {
  const now = judge(d, need).score; let best = null;
  const tryIt = (id, dq) => {
    const cur = (d.find(e => e[0] === id) || [0, 0])[1], q = cur + dq; if (q < 0 || (dq < 0 && q < (floor[id] || 0))) return;
    const n = d.filter(e => e[0] !== id); if (q > 0) n.push([id, q]); if (!n.length || n.reduce((t, e) => t + (I[e[0]].u ? .2 : e[1]), 0) > 4.5) return;
    const s = judge(n, need).score - Math.abs(dq) * .5; if (s > now + 1 && (!best || s > best.s)) best = { id, dq, cur, q, s };
  };
  for (const id of new Set([...shelf, ...d.map(e => e[0])])) for (const st of I[id].u ? [1, -1, 2, -2] : [.25, -.25, .5, -.5, .75, -.75, 1, -1, 1.5, 2]) tryIt(id, st);
  return best;
}
function closest(d) {
  const W = (id, q) => I[id].u ? .12 : q; let best = null;
  for (const c of CLASSICS) { let lo = 0, hi = 0; for (const id of new Set([...d, ...c.p].map(e => e[0]))) { const a = W(id, (d.find(e => e[0] === id) || [0, 0])[1]), b = W(id, (c.p.find(e => e[0] === id) || [0, 0])[1]); lo += Math.min(a, b); hi += Math.max(a, b); } const s = lo / hi; if (!best || s > best.s) best = { s, c }; }
  return best && best.s > .45 ? best.c : null;
}

// Is this a new drink? Shares of the glass are compared, so a small Daiquiri is still a Daiquiri.
// Lime for lemon, rye for bourbon and the like do not make a new drink, and neither do new amounts of the same things.
const DRINKS = [...CLASSICS, ...KNOWN], ALIKE = { lime: 'lemon', agave: 'simple', rye: 'bourbon', agedrum: 'rum' };
function shares(d) {
  const o = {}, t = d.reduce((t, [id, q]) => t + (I[id].u ? .12 : q), 0);
  for (const [id, q] of d) { const k = ALIKE[id] || id; o[k] = (o[k] || 0) + (I[id].u ? .12 : q) / t; }
  return o;
}
function alike(d, c) {
  const a = shares(d), b = shares(c), poured = o => Object.keys(o).filter(k => !I[k].u).sort().join();
  let lo = 0, hi = 0; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { lo += Math.min(a[k] || 0, b[k] || 0); hi += Math.max(a[k] || 0, b[k] || 0); }
  return poured(a) === poured(b) ? Math.max(lo / hi, .8) : lo / hi;
}
// c is the closest known drink, and the one shown beside yours. like: the known drink it nearly is. riff: the known drink it grew out of. Neither: it stands alone.
// A riff is judged on what goes with the spirit, so swapping only the spirit counts, and sharing only the spirit does not.
function origin(d) {
  const rest = d => d.filter(e => !isSpirit(e[0])), top = f => DRINKS.map(c => ({ c, n: c.name.split(',')[0], ...f(c.p) })).reduce((a, b) => b.s > a.s + 1e-9 ? b : a);
  const near = top(p => ({ s: alike(d, p) }));
  if (near.s >= .799) return { like: near.n, c: near.c };
  const kin = top(p => { const r = alike(rest(d), rest(p)); return r >= .35 ? { s: r + alike(d, p) } : { s: 0 }; });
  return kin.s ? { riff: kin.n, c: kin.c } : {};
}
// Both markers in the pale blocks, and nothing else badly off.
const balanced = j => !j.m.x && !j.m.y && ['', 'polite', 'clash'].includes(j.fault);

// One rule to end the night on. e.f is the fault of the first taste, e.fd is what was in the glass.
const SOUR_RULE = 'A sour starts at 2 spirit, ¾ sour, ¾ sweet.';
const MILD_RULE = 'Grapefruit is a weak sour. If it is the only one, pour 1½ to 2 oz and hold the syrup to ¼.';
const GOOD_RULES = [
  'Keep the numbers and swap one bottle. That is how most new drinks are made.',
  'Split one ingredient into two halves that get along. You get depth without touching the balance.',
  'When a drink is right, change it by a quarter ounce and taste again. That is how you learn where the edges are.'
];
function ruleOf(e) {
  const { sour, mild } = measure(e.fd), has = t => e.fd.some(x => I[x[0]].t === t);
  const rule = {
    sharp: has('sweet') || !has('liqueur') ? SOUR_RULE : 'Liqueur has under half the sugar of syrup. Against ¾ sour, back it up with about ¼ syrup.',
    sticky: sour && !has('sweet') ? 'Liqueurs add up. Against ¾ sour, stop at about 1½ in all.' : sour ? 'Never pour more syrup than sour. Start them level, at ¾ each.' : 'No citrus? For 2 spirit, start at ¼ syrup or ½ liqueur.',
    dry: 'Give 2 spirit one sweet partner: ¼ syrup, ½ liqueur or 1 sweet vermouth.',
    thin: 'Start with 2 spirit and build around it. Ice waters down everything you pour.',
    hot: sour ? SOUR_RULE : 'Stirring spirit with vermouth? Start at 2 to 1.',
    sharpjuice: 'Most drinks want ¾ lemon or lime. Past an ounce, juice is all you taste.',
    bitter: 'Bitter needs equal parts strong and sweet. A Negroni is 1, 1, 1 for a reason.',
    clash: 'Taste two things together before you add a third.',
    polite: 'Every bottle needs a friend in the glass. If it has none, leave it out.',
    miss: 'Pick the spirit first, then the one flavor the drink is about. Everything else supports those two.',
    small: 'Most drinks come to about 3 oz before ice. Build to that, then adjust.'
  };
  rule.bare = rule.dry;
  if (mild) rule.sharp = rule.sticky = rule.hot = MILD_RULE;
  return rule[e.f];
}
function ruleFor(log) {
  const off = log.filter(e => e.f && e.first < 88), by = {};
  for (const e of off) { const g = by[ruleOf(e)] ||= { cost: 0, all: [] }; g.all.push(e); g.cost += (100 - e.first) * (e.f === 'miss' ? .4 : 1); } // misreading an order teaches less than a bad balance
  const [rule, g] = Object.entries(by).sort((a, b) => b[1].cost - a[1].cost)[0] || [];
  if (rule) return { rule, from: g.all.sort((a, b) => a.first - b.first)[0], times: g.all.length };
  return { rule: log.length && log.every(e => e.first >= 88) ? GOOD_RULES[log.reduce((t, e) => t + e.first, 0) % 3] : SOUR_RULE };
}
