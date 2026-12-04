"""Thought Bubble levels 27–44 for the December 18 queue."""
from pathlib import Path

source = Path(__file__).with_name('batch1.py').read_text(encoding='utf-8')
exec(source.split('REELS_DEF = [')[0])
COPY = {}
exec('def write(r):' + source.split('def write(r):')[1].split("if __name__ == '__main__':")[0].replace('batch1.py','dec18.py'))

# Slug, mode, room, character, objective, opening, failed choice, reply, winning choice,
# reply, score card and final reversal.
EPISODES = [
 ('charger-quest','INVENTORY','living','didi','FIND THE CHARGER','Phone ek percent. Charger gayab.','Mera charger dekha?','Haan. Mere phone mein laga hai.','Yeh power bank le. Charger de.','Woh bhi maine charge nahi kiya.','BATTERY SAVED','Mummy ke phone mein doosra socket mil gaya. Mummy ne phone hi le liya.'),
 ('blanket-coop','CO-OP','living','bro','SHARE ONE BLANKET','Ek kambal. Do players.','Aadha tera, aadha mera.','Main sirf kona le raha hoon.','Kambal ko ulta ghumao.','Ab pair dono ke bahar hain.','TEAM SURVIVES','Subah pata chala mummy ne doosra kambal sofa pe rakha tha.'),
 ('chai-balance','BALANCE','kitchen','mum','DELIVER THE CHAI','Ek tray. Chaar cup. Seedhi tedhi.','Ek hi trip mein sab le jaaunga.','Beta, ek cup mein chai bhi daal le.','Do cup le jaata hoon. Phir do.','Shabash. Ab biskut bhi le ja.','ZERO SPILLS','Sabse pehle biskut seedhi se neeche gaya.'),
 ('queue-swap','RACE','market','dad','PICK THE FASTEST LINE','Papa ne chhoti line chuni. Galti.','Is line mein sirf ek customer hai.','Unke paas poore mahine ka ration hai.','Hum apni list baant lete hain.','Main doodh laata hoon. Tum bill dekho.','CHECKOUT CLEAR','Dono ne alag line mein ek hi doodh khareed liya.'),
 ('bucket-lock','PUZZLE','living','mum','FIND THE HOUSE KEY','Chaabi gum. Mummy ko sab yaad.','Shayad chaabi auto mein gir gayi.','Jis auto mein chaabi se ghar khola tha?','Jo kapde badle the, unki jeb dekho.','Mil gayi. Kapde dhulne se pehle.','KEY RECOVERED','Jeb mein kal ka cinema ticket bhi tha. Ab mummy ko sab yaad hai.'),
 ('roti-round','ENDURANCE','kitchen','mum','FINISH DINNER','Mummy ki ek roti ka matlab kya hai?','Bas ek aur. Pakka last.','Yeh toh aadhi hai. Doosri aadhi lo.','Kal ke liye roll bana dein?','Theek hai. Usme sabzi bhi rakh dungi.','PLATE CLEAR','Roll ke saath mummy ne do extra roti pack kar di.'),
 ('suitcase-grid','PACKING','living','dad','CLOSE THE SUITCASE','Suitcase band. Zip abhi bhi khuli.','Papa, upar baith jao.','Beta, usme sheeshe ki bottle hai.','Jacket pehen leta hoon. Jagah banegi.','Ab zip band. Bahar battis degree.','BAG CLOSED','Station tak jacket pehen ke gaya. Train mein Papa ne jacket maang li.'),
 ('doorbell-trial','REACTION','corridor','didi','CATCH THE DELIVERY','Doorbell baji. Sabne suna. Koi nahi utha.','Didi, tum darwaaze ke paas ho.','Aur tumne order kiya tha.','Jo pehle kholega, pehla momos uska.','Ruko, main pahunch gayi.','DELIVERY CAUGHT','Didi ne pehla momos liya. Phir bola chutney ke bina count nahi hota.'),
 ('fridge-scan','DEDUCTION','kitchen','bro','FIND THE LEFTOVER CAKE','Fridge mein cake ka dabba hai. Cake?','Yeh wala box pakka cake hai.','Kholo. Kal ki bhindi hai.','Jo tray sabse peeche hai woh dikhao.','Us mein cake hai. Par mummy ka.','CAKE LOCATED','Mummy ne dono ko cake diya. Pehle bhindi khatam karayi.'),
 ('quiet-crunch','STEALTH','living','mum','EAT CHIPS QUIETLY','Raat ke do baje. Chips full volume.','Packet dheere kholunga.','Beta, maine packet ki awaaz sun li.','Aapke liye bhi bowl le aaoon?','Haan. Par papa ko mat jagaana.','STEALTH TEAM FORMED','Papa pehle se kitchen mein the. Unke bowl mein chutney bhi thi.'),
 ('sofa-fort','BUILD MODE','living','bro','BUILD A PILLOW FORT','Do takiye. Ek mahal.','Sabse bada takiya chhat pe rakh.','Chhat ke saath deewar bhi gir gayi.','Do kursi. Beech mein chadar.','Fort ready. Ab entry fee kya hai?','FORT STANDS','Mummy ne entry fee laga di. Saare takiye wapas apni jagah.'),
 ('photo-blink','PERFECT TIMING','living','didi','GET ONE GOOD PHOTO','Family photo. Kisi ki aankh band hai.','Sab log teen pe smile karo.','Papa ne do pe aankh band kar li.','Main video chalaata hoon. Frame nikaal lenge.','Ek frame mil gaya. Mummy hass rahi hain.','FRAME SAVED','Wahi photo mummy ne family group ka icon bana diya.'),
 ('fan-speed','NEGOTIATION','living','dad','AGREE ON FAN SPEED','Pankhe ki speed pe ghar ka budget atak gaya.','Paanch pe chala dein?','Mere saare papers ud jaayenge.','Teen pe rakhte hain. Main papers daba deta hoon.','Chalo. Paperweight kahan hai?','BOTH SIDES AGREE','Paperweight remote nikla. Papa ne TV bhi chala diya.'),
 ('exam-pencil','RESOURCE MODE','classroom','teacher','GET ONE WORKING PENCIL','Exam shuru. Pencil ki nok gayi.','Maam, thoda time milega?','Time milega. Pencil kaun dega?','Maam, mere pouch mein spare hai.','Achha. Ab naam likho.','PENCIL EQUIPPED','Naam likha. Phir pata chala aaj exam hi nahi tha.'),
 ('shop-change','TRADING','market','shop','PAY THE EXACT AMOUNT','Dukaan mein chhutta nahi. Toffee ready hai.','Uncle, toffee ki jagah chhutta?','Beta, mere paas bhi chhutta nahi.','Kal ki toffee aaj change mein chalegi?','Woh toh tumne kha li hogi.','PAYMENT SOLVED','Mummy ne exact change diya. Toffee waapas maangi.'),
 ('umbrella-duo','ESCORT','corridor','didi','GET HOME DRY','Baarish tez. Chhata ek.','Chhata mere paas rakho. Main lamba hoon.','Aur mera bag poora bheeg raha hai.','Bag beech mein. Hum dono paas chalte hain.','Bas. Ab dono ka ek ek kandha geela.','BAG SAVED','Bag khola. Andar kapde pehle se geele the. Swimming se aaye the.'),
 ('gift-detective','MYSTERY','living','bro','GUESS THE GIFT','Pehle gift mat hilana. Maine hila diya.','Awaaz se lag raha hai building set hai.','Phir itna halka kyun hai?','Card par likha hint padho.','Likha hai agla dabba kholo.','GIFT FOUND','Saat dabbon ke andar ek card tha. Building set tum dono milke chunna.'),
 ('remote-team','STRATEGY','living','dad','CHOOSE FAMILY MOVIE','Remote ek. Film ke vote chaar.','Sab apni pasand batao.','Chaar logon ne paanch filmein boli hain.','Trailer pe vote. Jo jeete woh lagao.','Chalo. Pehle popcorn bana lo.','MOVIE SELECTED','Popcorn aaya, sab so gaye. Remote ne poori film dekhi.'),
 ('lunch-trade','BARTER','classroom','bro','SWAP ONE LUNCH ITEM','Lunch break. Sabko mera paratha chahiye.','Ek paratha ke badle do chips?','Main saara packet de dunga. Achar bhi chahiye.','Theek hai. Achar ka swap alag hoga.','Mere paas aam ki candy hai. Deal?','TRADE COMPLETE','Ghar aaya toh mummy ne poocha. Lunch mein paratha kisne khaya? Maine bola poori class ne.'),
]

if __name__ == '__main__':
    for index, (slug, mode, room, who, quest, hook, miss, pushback, win, response, badge, twist) in enumerate(EPISODES, 21):
        rid = f'tb2d-{index:03d}-{slug}'
        choices = [miss, win]
        lines = [
            Q(hook), C(choices, 0, hold=1.05), Y(miss), N(who, pushback, meter=.92),
            F('TRY ANOTHER MOVE'), RS(), C(choices, 1, hold=1.12),
            Y(win, mood='happy'), N(who, response, mood='happy', meter=.12),
            WIN('Level clear!', badge), B('BONUS SCENE', say=twist, y=680), SH('SEND THIS TO PLAYER TWO'),
        ]
        write(dict(id=rid, level=index+6, mode=mode, quest=quest, hook=hook,
                   room=room, meter={'label':'PRESSURE','start':.4},
                   cast=[cast('you','player',170,mood='nervous'),cast(who,'boss',548,mood='happy')],
                   lines=lines, meta=(f'Level {index+6}: {slug.replace("-", " ")}', hook,
                                     ['thoughtbubble','desi','lifeisagame','animation','comedy'], 'Tum kaunsa option choose karte?')))
        reel = Path(REELS) / rid / 'voice.json'
        voice = json.loads(reel.read_text(encoding='utf-8'))
        voice['language'] = 'hi'
        reel.write_text(json.dumps(voice, indent=1) + '\n', encoding='utf-8')
