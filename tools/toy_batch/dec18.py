"""ToyBoxTheory December 6–18. Build with the existing CineStory kit."""
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
exec((HERE / 'new5.py').read_text(encoding='utf-8').split('# ------------------------------------------------------------------ 242')[0])

# Hook, setup and payoff are timed from the recorded narration.
REELS_DATA = [
 ('moon-feather','A hammer tied a feather in a race.','Dave Scott held both above the Moon. On Earth the feather would flutter behind because air pushes back against it.','He let go. Both hit the lunar dirt together. The Moon barely has an atmosphere, so the feather finally got a fair race.','hammer','https://nssdc.gsfc.nasa.gov/planetary/lunar/apollo_15_feather_drop.html'),
 ('lightning-launch','Lightning hit this rocket. Twice.','Apollo Twelve was still climbing when the crew saw its instrument readings go haywire. The rocket kept flying while the astronauts and ground team worked the problem.','They restored usable readings, checked the spacecraft in orbit and carried on. The flight that almost lost its instruments still landed on the Moon.','rocket','https://www.nasa.gov/wp-content/uploads/static/history/SP-4214/ch11-2.html'),
 ('golden-record','There is a record player manual on a spacecraft.','Each Voyager carries a gold plated record with sounds and pictures from Earth. Anyone finding it would need to know how to play it.','The cover carries diagrams showing how to play the disk. Our message to the stars came with instructions.','record','https://science.nasa.gov/mission/voyager/golden-record-contents/'),
 ('space-pen','The space pen story gets the punchline backward.','You may have heard that NASA spent a fortune inventing a pen while the Soviets just used pencils. A private company actually developed the pressure fed pen.','NASA bought it. So did the Soviets. The two sides in the space race agreed on the one thing that mattered at the time. A pen that worked.','pen','https://www.nasa.gov/technology/tech-transfer-spinoffs/space-pens-pencils-and-how-nasa-takes-notes-in-space/'),
 ('signal-before-cars','The first traffic light was built before cars took over.','London put it near Westminster Bridge in eighteen sixty eight. A police officer operated the signal, and gas lit it at night.','Then the gas signal exploded. The idea of a traffic light survived. The idea of lighting it with gas did not.','signal','https://blogs.loc.gov/picturethis/2018/07/taking-on-traffic-a-closer-look-at-the-signals/'),
 ('chip-iron','The crunch in your chip bag owes something to an iron.','Laura Scudder had workers turn wax paper into bags and seal them with a warm iron. Before that, chips were often scooped from barrels or cases.','The seal kept the chips fresher. The clever part of the snack was the part you threw away.','chips','https://invention.si.edu/invention-stories/potato-chip-inventions'),
 ('burr-hooks','A prickly weed inspired a fastener.','George de Mestral examined the burrs that stuck to fabric and fur. Under magnification he could see little hooks holding on to loops.','He turned that hitchhiker into a reusable fastener. The plant had already figured out how to hold on without glue.','burr','https://www.smithsonianmag.com/innovation/patent-pending-1-144457143/'),
 ('rail-clock','Train companies changed what time it was.','Towns used their own local time. That was fine until railway schedules had to connect places where noon happened at different moments.','Railroads switched to standard time zones in eighteen eighty three. The clocks had to agree before the timetables could.','clock','https://blogs.loc.gov/law/2024/11/whose-time-is-it-anyway-a-brief-history-of-standardized-time-zones-in-the-united-states/'),
 ('liberty-crates','The Statue of Liberty arrived with nowhere to stand.','The statue was shipped from France in pieces. Across the ocean, the project to build its pedestal had run out of money.','Joseph Pulitzer used his newspaper to bring in donations. A landmark nearly stranded in crates finally got its feet off the ground.','liberty','https://www.nps.gov/stli/learn/historyculture/liberty-island-a-chronology.htm'),
 ('paper-bag-bottom','A paper bag used to have a serious design problem.','Margaret Knight designed a machine that folded and pasted paper into bags with a flat bottom. A flat bottom made the bag easier to stand up and fill.','The clever invention was the machine that could make that shape again and again. Even the bag your lunch comes in needed an engineer.','bag','https://ssec.si.edu/sites/default/files/other/Women%20in%20STEM%20at%20the%20Smithsonian_En.pdf'),
 ('return-desk','He tried to return a time machine.','The clerk asked for the original receipt. He went back to yesterday and brought it in. The clerk checked the date twice.','Then she asked whether the machine had been used. He looked at the receipt. Every answer he could give was evidence.','clock',None),
 ('undo-button','His new remote could undo anything.','He undid spilling his coffee. He undid sending a terrible email. Then he undid buying the remote.','The remote vanished. The coffee fell again. And his boss replied to the email with one word. Interesting.','pen',None),
 ('silent-library','A library hired a man to make it quieter.','He took away the squeaky chairs and fixed the rattling windows. Soon you could hear a pin drop from across the room.','Then a pin actually dropped. Everyone turned to glare at the librarian. He had made silence too loud.','signal',None),
 ('invisible-paint','The museum bought a can of invisible paint.','The artist handed over a blank canvas. The guard leaned it against a wall and spent an hour making sure nobody touched it.','Then the curator hung the receipt. It was the only thing in the exhibit anyone could see.','record',None),
 ('door-mat','His welcome mat took its job too seriously.','Every time he stepped out, the mat welcomed him home. Every time a parcel arrived, it welcomed that too.','One day he got locked outside. The mat said make yourself at home. The door said nothing.','bag',None),
 ('alarm-contract','His alarm clock offered him five extra minutes.','He hit snooze and got five minutes. Then another five. Then the clock printed a bill.','He had forgotten to read the terms. The minutes were extra. They were due back at bedtime.','clock',None),
 ('decoy-cookie','He put a decoy cookie on the plate.','The real cookie was hidden in a box on the top shelf. He waited behind the door to catch his brother in the act.','His brother walked straight to the box. The decoy was the box. Their mum had already eaten the cookie.','chips',None),
 ('office-trophy','He won an award for never taking a day off.','The boss handed him a golden trophy and told him he could finally go home early. He packed up and headed to the lift.','Inside the trophy was a tiny clock. It told him to come back tomorrow to collect his actual day off.','liberty',None),
 ('last-brick','The builder used every brick except one.','He checked the instructions and counted the windows twice. The spare brick did not fit the roof, the door or the stairs.','His daughter put it under the table leg. The building had been perfect. The table was the thing that needed fixing.','burr',None),
]

PROPS = {
 'hammer': """box(hero,.18,1.35,.18,'#885430',-.46,.72,0); box(hero,.72,.28,.29,'#6d8498',-.46,1.46,0); const f=grp(hero,.55,.65,0); box(f,.06,1.15,.08,'#efdfad',0,0,0); for(let i=0;i<7;i++) box(f,.55-i*.038,.10,.06,'#f8f1ce',0,.1+i*.084,0).rotation.z=.37;""",
 'rocket': """cyl(hero,.39,.39,1.6,'#f3ebdd',0,.95,0); mesh(hero,new T.ConeGeometry(.39,.67,20),mat('#d74439'),0,2.07,0); for (const x of [-.38,.38]) box(hero,.19,.55,.19,'#d74439',x,.32,0);""",
 'record': """cyl(hero,.84,.84,.09,'#f2ac22',0,1,0).rotation.x=PI/2; for(let i=1;i<6;i++) mesh(hero,new T.TorusGeometry(i*.129,.012,8,48),mat('#9d653c'),0,1,.052); cyl(hero,.095,.095,.12,'#523935',0,1,0).rotation.x=PI/2;""",
 'pen': """cyl(hero,.13,.13,1.5,'#2484bf',0,1.05,0); cyl(hero,.032,.13,.3,'#dbac41',0,1.95,0); box(hero,.12,.54,.10,'#ffd569',.13,.86,.13);""",
 'signal': """cyl(hero,.085,.095,1.72,'#59636e',0,.86,0); box(hero,.38,.38,.34,'#332e38',0,1.74,0); for (const side of [-1,1]) { const arm=box(hero,.76,.15,.10,'#b93034',side*.42,1.51,.04); arm.rotation.z=side*.16; } ['#ec4e42','#46b570'].forEach((c,i)=>cyl(hero,.073,.073,.1,glow(c,.35),-.09+i*.18,1.74,.19).rotation.x=PI/2);""",
 'chips': """box(hero,1.25,1.46,.44,'#e99c18',0,.77,0); box(hero,1.26,.16,.45,'#f64542',0,1.48,0); sign(hero,'CRUNCH',1.11,.45,'#e99c18','#472c2d',0,.92,.23); for(let i=0;i<3;i++) cyl(hero,.18,.18,.05,'#d6a343',.67+i*.14,.07+i*.05,.1);""",
 'burr': """for(let i=0;i<7;i++){box(hero,.23,.27,.23,'#488d49',-.68+i*.23,.27,0); box(hero,.23,.27,.23,'#8a553d',-.68+i*.23,.62,0).rotation.z=.32;} box(hero,1.65,.25,.54,'#aad1a4',0,.08,0);""",
 'clock': """cyl(hero,.72,.72,.2,'#305d85',0,1.03,0).rotation.x=PI/2; cyl(hero,.62,.62,.22,'#fff7db',0,1.03,0).rotation.x=PI/2; for(let i=0;i<12;i++){const a=i*PI/6; box(hero,.045,.11,.04,'#354153',Math.sin(a)*.53,1.03+Math.cos(a)*.53,.13).rotation.z=-a;} box(hero,.055,.49,.04,'#d0443b',0,1.27,.16).rotation.z=-.4; box(hero,.06,.31,.04,'#323a4d',-.13,1.03,.18).rotation.z=1.44;""",
 'liberty': """box(hero,1.17,.45,.86,'#cfab83',0,.24,0); box(hero,.64,.94,.58,'#52a796',0,.93,0); ball(hero,.23,'#65baa4',0,1.64,0); box(hero,.16,.88,.17,'#52a796',-.42,1.53,0).rotation.z=.27; ball(hero,.14,glow('#ffae31'),-.54,2.04,0);""",
 'bag': """box(hero,.97,1.39,.66,'#c58d56',0,.71,0); box(hero,.83,.11,.59,'#896138',0,1.406,0); box(hero,.88,.45,.018,'#ddad73',0,1.03,.34);""",
}


CUSTOM = {
 'return-desk': PROPS['clock'] + "box(hero,1.42,.38,.73,'#59637c',0,.22,0); sign(hero,'RETURNS',1.2,.24,'#2c3759','#fff6de',0,.22,.38);",
 'undo-button': "box(hero,.59,1.41,.2,'#27405a',0,.92,0); box(hero,.34,.24,.12,'#d74233',0,1.28,.14); sign(hero,'UNDO',.4,.24,'#edae4b','#222235',0,.89,.111);",
 'silent-library': "for(let i=0;i<7;i++) box(hero,.17,.74+(i%3)*.18,.43,['#8d3b35','#2e6a7a','#d3ab52'][i%3],-.56+i*.18,.48,-.16); box(hero,1.45,.15,.7,'#673d2b',0,.09,0); cyl(hero,.024,.024,.7,'#aabdc5',.27,.69,.43).rotation.z=.75;",
 'invisible-paint': "box(hero,1.18,1.19,.11,'#6d4328',0,.91,0); box(hero,1.04,1.05,.113,'#fff7e4',0,.91,.012); cyl(hero,.27,.27,.55,'#8db9be',.56,.29,.35); sign(hero,'PAINT',.38,.2,'#8db9be','#273454',.56,.29,.63);",
 'door-mat': "box(hero,.95,1.56,.19,'#84583c',0,.82,-.34); box(hero,.75,1.38,.12,'#33577a',0,.76,-.19); ball(hero,.072,'#f9c459',.28,.77,-.1); box(hero,1.4,.09,.77,'#ab7449',0,.07,.4); sign(hero,'WELCOME',1.02,.24,'#ab7449','#392a20',0,.13,.35).rotation.x=-1.05;",
 'alarm-contract': PROPS['clock'] + "sign(hero,'SNOOZE',.71,.25,'#ce453d','#fff3d8',0,.26,.34);",
 'decoy-cookie': "box(hero,1.14,.48,.79,'#3f789a',0,.27,0); box(hero,1.19,.09,.83,'#23506f',0,.55,0); cyl(hero,.31,.31,.09,'#c18745',0,.65,0); for(let i=0;i<6;i++) ball(hero,.043,'#512e22',Math.cos(i)*.21,.71,Math.sin(i)*.21);",
 'office-trophy': "cyl(hero,.3,.41,.32,'#bf8526',0,1.42,0); cyl(hero,.08,.08,.63,'#e1a830',0,.95,0); box(hero,.82,.23,.61,'#65452c',0,.52,0); sign(hero,'NO DAYS OFF',.7,.14,'#65452c','#fff0bd',0,.52,.31); box(hero,.46,.15,.4,'#d69a33',0,.7,0);",
 'last-brick': "box(hero,1.18,1.08,.72,'#b85444',0,.62,0); box(hero,.86,.1,.77,'#eac76a',0,1.2,0); box(hero,.38,.75,.024,'#315a6e',.25,.43,.37); box(hero,.36,.34,.023,'#cde6d9',-.29,.81,.37); box(hero,.4,.14,.32,'#f1be4a',.79,.12,.31);",
}

def scene(prop, hook, end, number, slug):
    colors = ['#bdd5db', '#e5d0a6', '#c6d4aa', '#d7c5dc', '#abc9cf']
    settings = json.dumps([hook, end, colors[number % len(colors)], number])
    return '''
  const [hookLine, payoffLine, stageColor, variation] = SETTINGS;
  const stage = k.place(grp(k.root));
  k.only(stage);
  const hero = grp(stage, .32, .44, -.25);
  box(stage,8,.22,8,stageColor,0,-.13,-.6);
  box(stage,2.2,.42,1.65,'#456c82',.18,.20,0);
  for(let x=-3;x<=3;x++) for(let z=-3;z<=2;z++) cyl(stage,.12,.12,.055,stageColor,x*.65,.018,z*.65,12);
  for(let i=0;i<6;i++) box(stage,.7,.45+i%3*.25,.5,i%2?'#dbc074':'#89a0af',-2.55+i*.98,.29,-2.5);
  const witness = k.add(J({top: variation%2 ? '#ce5638' : '#306f94',bottom:'#2b3549'}),[-.68,0,.52],.22,stage);
  PROP
  for (const part of hero.children) part.userData.restY = part.position.y;
  function shot(i, t, u) {
    hero.rotation.y = .12 + (i===1 ? .95*u : .34*Math.sin(t*.85));
    let fall = variation===248 && i===2 ? .65*Math.min(1,u*4)**2 : 0;
    let rise = variation===249 && i===1 ? .8*u : 0;
    for (const part of hero.children) part.position.y = part.userData.restY - fall + rise;
    hero.position.y = variation===248 ? 1.1 : .44;
    witness.pose(i===1?'talk':'idle',t);
    if(i===0) ov = ctx => k.hookText(ctx,hookLine,{y:225,size:52});
    if(i===2) ov = ctx => k.hookText(ctx,payoffLine,{y:225,size:46});
    const views=[[[.35,1.54,4.65],[0,1.02,0]],[[1.45,1.88,4.6],[.02,1.0,-.12]],[[-.55,1.5,4.35],[.01,1.08,0]]];
    const [p,l]=views[i];
    return k.cam([p[0]+.24*u,p[1],p[2]-.39*u],l,42,{sky:stageColor});
  }
  const shots={hook:(t,u)=>shot(0,t,u),setup:(t,u)=>shot(1,t,u),payoff:(t,u)=>shot(2,t,u)};
'''.replace('SETTINGS',settings).replace('PROP',CUSTOM.get(slug, PROPS[prop]))

if __name__ == '__main__':
    for i, (slug, hook, setup, payoff, prop, source) in enumerate(REELS_DATA, 248):
        title = hook.rstrip('.')
        story(f'{i}-{slug}', title, f'{hook} {payoff}', 'What would you have done?',
              ['toybricks','animation','shorts', 'truestory' if source else 'comedy'],
              [source] if source else ['Original ToyBoxTheory sketch'],
              'truestory' if source else 'comedy',
              [('hook',hook),('setup',setup),('payoff',payoff)],
              scene(prop,hook, slug.replace('-', ' ').upper(),i,slug))
