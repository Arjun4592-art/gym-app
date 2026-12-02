import type { BodyPart, Equipment, Exercise, ExerciseGuide, Level } from "@/types/content";

// Starter library from 06-content-and-roles.md, Part B.
// Exercises without a written guide stay "draft": members only see reviewed exercises.

export const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const g = (
  setup: [string, string],
  movement: [string[], string[]],
  breathing: [string, string],
  mistakes: [string[], string[]],
  tip: [string, string],
  beginner: [string, string],
): ExerciseGuide => ({
  setup: { en: setup[0], hi: setup[1] },
  movement: { en: movement[0], hi: movement[1] },
  breathing: { en: breathing[0], hi: breathing[1] },
  mistakes: { en: mistakes[0], hi: mistakes[1] },
  tip: { en: tip[0], hi: tip[1] },
  beginner: { en: beginner[0], hi: beginner[1] },
});

const guides: Record<string, ExerciseGuide> = {
  "barbell-bench-press": g(
    ["Lie flat with eyes under the bar. Feet flat on the floor, shoulder blades pulled together, grip just wider than shoulders.", "Bench par seedha letiye, aankhein bar ke neeche. Pair zameen par, shoulder blades paas mein, grip kandhon se thodi chaudi."],
    [["Unrack the bar and hold it over your chest.", "Lower it slowly to the middle of your chest.", "Press up until your arms are straight."], ["Bar uthakar seene ke upar rakhiye.", "Dheere se seene ke beech tak laiye.", "Haath seedhe hone tak upar dhakeliye."]],
    ["Breathe in as the bar goes down. Breathe out as you press up.", "Bar neeche aate waqt saans andar, upar dhakelte waqt saans bahar."],
    [["Bouncing the bar off the chest.", "Lifting your hips off the bench.", "Flaring elbows straight out to the sides."], ["Bar ko seene par uchhalna.", "Kamar bench se uthana.", "Kohniyan bilkul side mein phailana."]],
    ["Think of pushing yourself away from the bar. Feel the chest, not the shoulders.", "Socho ki aap khud ko bar se door dhakel rahe hain. Chest mein mehsoos karein, kandhon mein nahi."],
    ["Start with the machine chest press or an empty bar and ask for a spotter.", "Machine chest press ya khaali bar se shuru karein, aur spotter se madad lein."],
  ),
  "goblet-squat": g(
    ["Hold one dumbbell close to your chest. Feet a little wider than shoulders, toes slightly out.", "Ek dumbbell seene ke paas pakadiye. Pair kandhon se thode chaude, panje thode bahar."],
    [["Sit down between your legs, keeping your chest up.", "Go as low as you can with heels on the floor.", "Push through the heels to stand."], ["Chest upar rakhte hue taangon ke beech neeche baithiye.", "Edi zameen par rakhte hue jitna ho sake neeche jaiye.", "Edi se dhakelkar khade ho jaiye."]],
    ["Breathe in on the way down. Breathe out as you stand.", "Neeche jaate waqt saans andar, khade hote waqt saans bahar."],
    [["Knees falling inward.", "Heels lifting off the floor.", "Rounding the lower back."], ["Ghutne andar ki taraf girna.", "Edi zameen se uthna.", "Kamar ka niche se gol ho jana."]],
    ["Keep the dumbbell against your chest. It helps you stay upright.", "Dumbbell ko seene se chipka kar rakhein. Isse body seedhi rehti hai."],
    ["Squat to a box or bench, or hold a light weight.", "Bench tak baithiye, ya halka weight lijiye."],
  ),
  "lat-pulldown": g(
    ["Sit with thighs under the pad. Hold the bar wider than shoulders with palms facing away.", "Pad ke neeche jaanghein rakhkar baithiye. Bar ko kandhon se chaude grip se, hathelian aage ki taraf."],
    [["Lean back a little and pull the bar to your upper chest.", "Squeeze your shoulder blades down and together.", "Let the bar rise slowly until arms are straight."], ["Thoda peeche jhukkar bar ko upar seene tak kheenchiye.", "Shoulder blades ko neeche aur paas laiye.", "Bar ko dheere se upar jaane dein jab tak haath seedhe na ho jayein."]],
    ["Breathe out as you pull. Breathe in as the bar goes up.", "Kheenchte waqt saans bahar, bar upar jaate waqt saans andar."],
    [["Pulling the bar behind the neck.", "Swinging the body to move the weight.", "Shrugging the shoulders up."], ["Bar ko gardan ke peeche kheenchna.", "Weight ke liye body ko jhulana.", "Kandhe upar uthana."]],
    ["Lead with your elbows, as if putting them in your back pockets.", "Kohniyon se kheenchiye, jaise unhe peeche ki jeb mein daal rahe hon."],
    ["Use a lighter weight, or start with the assisted pull-up machine.", "Halka weight lijiye, ya assisted pull-up machine se shuru karein."],
  ),
  "seated-dumbbell-shoulder-press": g(
    ["Sit with your back supported. Hold the dumbbells at shoulder height, palms facing forward.", "Peeth ko sahara dekar baithiye. Dumbbell kandhon ki unchai par, hathelian aage."],
    [["Press both dumbbells up until arms are straight.", "Pause for a moment at the top.", "Lower slowly back to shoulder height."], ["Dono dumbbell upar dhakeliye jab tak haath seedhe na ho jayein.", "Upar ek pal rukiye.", "Dheere se kandhon tak wapas laiye."]],
    ["Breathe out as you press. Breathe in as you lower.", "Dhakelte waqt saans bahar, neeche laate waqt saans andar."],
    [["Arching the lower back.", "Using momentum from the legs.", "Lowering too fast."], ["Kamar ko zyada mod dena.", "Pairon ke jhatke se uthana.", "Bahut tezi se neeche laana."]],
    ["Keep your ribs down and core tight so the shoulders do the work.", "Pasliyan neeche aur core tight rakhein, taaki kaam kandhon se ho."],
    ["Start with light dumbbells, or press one arm at a time.", "Halke dumbbell se shuru karein, ya ek haath se ek baar mein dhakeliye."],
  ),
  plank: g(
    ["Rest on your forearms and toes. Elbows under shoulders, body in one straight line.", "Forearms aur panjon par tikiye. Kohniyan kandhon ke neeche, body ek seedhi line mein."],
    [["Tighten your stomach and squeeze your glutes.", "Hold the position without letting the hips sag.", "Rest when your form starts to slip."], ["Pet ko tight kijiye aur glutes ko daba kar rakhiye.", "Kamar ko jhukne diye bina position hold kijiye.", "Form bigadne lage to aaram kijiye."]],
    ["Breathe slowly and steadily. Do not hold your breath.", "Dheere aur barabar saans lijiye. Saans rokiye nahi."],
    [["Hips too high or sagging low.", "Looking forward and straining the neck.", "Holding the breath."], ["Kamar bahut upar ya neeche.", "Aage dekhkar gardan par zor dena.", "Saans rok lena."]],
    ["Pull your elbows toward your toes without moving them. You will feel the abs switch on.", "Kohniyon ko panjon ki taraf kheenchne ka socho, hilaiye nahi. Abs kaam karte mehsoos honge."],
    ["Do it with knees on the floor, or against a wall.", "Ghutne zameen par rakhkar, ya deewar par kijiye."],
  ),
  "leg-curl": g(
    ["Adjust the pad so it sits just above your heels. Hips stay pressed into the seat or bench.", "Pad ko edi ke thoda upar set kijiye. Kamar seat ya bench se laga kar rakhiye."],
    [["Curl your heels toward your glutes.", "Squeeze the back of your thighs.", "Return slowly without letting the weight drop."], ["Edi ko glutes ki taraf modiye.", "Jaangh ke peeche wali muscle ko daba kar rakhiye.", "Weight girne diye bina dheere se wapas aaiye."]],
    ["Breathe out as you curl. Breathe in as you return.", "Modte waqt saans bahar, wapas aate waqt saans andar."],
    [["Lifting the hips off the pad.", "Swinging the weight.", "Going too heavy."], ["Kamar pad se uthana.", "Weight ko jhulana.", "Bahut bhaari weight lena."]],
    ["Take two seconds to come back. The slow part builds the most strength.", "Wapas aane mein do second lagaiye. Dheemi movement se zyada strength banti hai."],
    ["Use a light weight and a smaller range of movement.", "Halka weight aur chhoti range se shuru karein."],
  ),
  "machine-chest-press": g(
    ["Adjust the seat so the handles are at mid-chest. Back flat on the pad, feet on the floor.", "Seat aise set kijiye ki handle seene ke beech mein hon. Peeth pad par, pair zameen par."],
    [["Push the handles forward until arms are almost straight.", "Pause for a moment.", "Return slowly until you feel a light stretch in the chest."], ["Handle ko aage dhakeliye jab tak haath lagbhag seedhe na ho jayein.", "Ek pal rukiye.", "Seene mein halka khinchav mehsoos hone tak dheere wapas aaiye."]],
    ["Breathe out as you push. Breathe in as you return.", "Dhakelte waqt saans bahar, wapas aate waqt saans andar."],
    [["Shrugging the shoulders up.", "Locking the elbows hard.", "Letting the weight stack slam."], ["Kandhe upar uthana.", "Kohniyon ko zor se lock karna.", "Weight stack ko patakna."]],
    ["Keep shoulders back and down, and think of squeezing the chest together.", "Kandhe peeche aur neeche rakhein, aur chest ko paas laane ka socho."],
    ["Start with the lightest plate and focus on a slow, smooth rep.", "Sabse halki plate se shuru karein aur dheeme, smooth rep par dhyaan dein."],
  ),
  "push-up": g(
    ["Hands slightly wider than shoulders, body in a straight line from head to heels.", "Haath kandhon se thode chaude, sir se edi tak body ek seedhi line mein."],
    [["Lower your chest toward the floor.", "Keep elbows at about 45 degrees from the body.", "Push back up until arms are straight."], ["Seena zameen ki taraf laiye.", "Kohniyan body se lagbhag 45 degree par rakhiye.", "Haath seedhe hone tak wapas dhakeliye."]],
    ["Breathe in on the way down. Breathe out as you push up.", "Neeche jaate waqt saans andar, upar dhakelte waqt saans bahar."],
    [["Hips sagging.", "Only going halfway down.", "Elbows flaring wide."], ["Kamar jhukna.", "Aadha hi neeche jana.", "Kohniyan bahut chaudi karna."]],
    ["Squeeze your glutes and stomach so the body moves as one piece.", "Glutes aur pet tight rakhein, taaki poori body ek saath chale."],
    ["Do push-ups on your knees, or with hands on a bench.", "Ghutno par, ya haath bench par rakhkar push-up kijiye."],
  ),
  "lateral-raise": g(
    ["Stand tall with a light dumbbell in each hand, arms by your sides, a slight bend in the elbows.", "Seedhe khade hoiye, har haath mein halka dumbbell, haath side mein, kohniyan thodi mudi hui."],
    [["Raise both arms out to the sides until they reach shoulder height.", "Pause briefly.", "Lower slowly."], ["Dono haath side mein kandhon ki unchai tak uthaiye.", "Thodi der rukiye.", "Dheere se neeche laiye."]],
    ["Breathe out as you lift. Breathe in as you lower.", "Uthaate waqt saans bahar, neeche laate waqt saans andar."],
    [["Swinging the body.", "Lifting above shoulder height.", "Using weights that are too heavy."], ["Body ko jhulana.", "Kandhon se upar uthana.", "Bahut bhaari weight lena."]],
    ["Lead with the elbows, as if pouring water from a jug.", "Kohniyon se uthaiye, jaise jug se paani undel rahe hon."],
    ["Use very light dumbbells, or do it seated.", "Bahut halke dumbbell lijiye, ya baith kar kijiye."],
  ),
  "incline-dumbbell-press": g(
    ["Set the bench to a low incline. Sit back with a dumbbell on each thigh, then lie back and bring them to chest height.", "Bench ko halka incline kijiye. Dumbbell jaangh par rakhkar peeche letiye aur unhe seene ki unchai par laiye."],
    [["Press the dumbbells up and slightly together.", "Pause at the top without clanging them.", "Lower slowly until elbows are just below the bench."], ["Dumbbell ko upar aur thoda paas dhakeliye.", "Upar rukiye, dumbbell takraiye nahi.", "Kohniyan bench se thodi neeche aane tak dheere laiye."]],
    ["Breathe in as you lower. Breathe out as you press.", "Neeche laate waqt saans andar, dhakelte waqt saans bahar."],
    [["Setting the bench too steep.", "Letting the dumbbells drift apart.", "Arching the lower back."], ["Bench ko bahut steep karna.", "Dumbbell ka door ho jana.", "Kamar mod dena."]],
    ["Feel the upper chest, just below the collarbone.", "Collarbone ke neeche upar ke chest mein mehsoos karein."],
    ["Use light dumbbells and a flat bench first.", "Pehle halke dumbbell aur flat bench se shuru karein."],
  ),
  "overhead-dumbbell-extension": g(
    ["Sit or stand holding one dumbbell with both hands overhead, arms straight.", "Baith kar ya khade hokar ek dumbbell dono haathon se sir ke upar, haath seedhe."],
    [["Bend the elbows to lower the dumbbell behind your head.", "Keep the upper arms close to your ears.", "Straighten the arms to lift it back up."], ["Kohniyan modkar dumbbell ko sir ke peeche laiye.", "Upar ke baju kaanon ke paas rakhiye.", "Haath seedhe karke wapas upar laiye."]],
    ["Breathe in as you lower. Breathe out as you lift.", "Neeche laate waqt saans andar, uthaate waqt saans bahar."],
    [["Letting the elbows flare out.", "Arching the back.", "Using too much weight."], ["Kohniyan bahar phailna.", "Kamar mod dena.", "Zyada weight lena."]],
    ["Feel the stretch in the back of the arm at the bottom.", "Neeche baju ke peeche khinchav mehsoos karein."],
    ["Use a light dumbbell and sit with back support.", "Halka dumbbell aur peeth ke sahare ke saath baithiye."],
  ),
  "hammer-curl": g(
    ["Stand tall with a dumbbell in each hand, palms facing each other.", "Seedhe khade hoiye, har haath mein dumbbell, hathelian ek-dusre ki taraf."],
    [["Curl the dumbbells up without turning the wrists.", "Squeeze at the top.", "Lower slowly."], ["Kalai ghumaye bina dumbbell ko upar modiye.", "Upar daba kar rakhiye.", "Dheere neeche laiye."]],
    ["Breathe out as you curl. Breathe in as you lower.", "Modte waqt saans bahar, neeche laate waqt saans andar."],
    [["Swinging the body.", "Moving the elbows forward.", "Rushing the lowering part."], ["Body ko jhulana.", "Kohniyan aage karna.", "Neeche laane mein jaldi karna."]],
    ["Keep the elbows still and feel the outer arm work.", "Kohniyan sthir rakhein aur baju ke bahar ka hissa kaam karta mehsoos karein."],
    ["Use lighter dumbbells and curl one arm at a time.", "Halke dumbbell lijiye aur ek-ek haath se kijiye."],
  ),
  "triceps-pushdown": g(
    ["Stand facing the cable, elbows tucked at your sides, hands holding the bar or rope.", "Cable ke saamne khade hoiye, kohniyan side mein chipki hui, haath bar ya rope par."],
    [["Push the bar down until arms are straight.", "Squeeze the back of your arms.", "Let the bar rise slowly until elbows are at 90 degrees."], ["Bar ko neeche dhakeliye jab tak haath seedhe na ho jayein.", "Baju ke peeche wali muscle ko daba kar rakhiye.", "Bar ko dheere upar aane dein jab tak kohni 90 degree par na aa jaye."]],
    ["Breathe out as you push down. Breathe in as it rises.", "Neeche dhakelte waqt saans bahar, bar upar aate waqt saans andar."],
    [["Letting the elbows drift forward.", "Leaning over the bar.", "Using the shoulders to push."], ["Kohniyan aage khisakna.", "Bar par jhuk jana.", "Kandhon se dhakelna."]],
    ["Keep elbows still like hinges. Only the forearms move.", "Kohniyan kabza ki tarah sthir rakhein. Sirf forearm hilein."],
    ["Use the rope attachment with a light weight.", "Rope attachment aur halka weight lijiye."],
  ),
  "barbell-curl": g(
    ["Stand tall, feet shoulder-width apart. Hold the bar with palms facing up, hands shoulder-width apart.", "Seedhe khade hoiye, pair kandhon ki chaudai par. Bar ko hathelian upar karke, haath kandhon ki chaudai par pakadiye."],
    [["Curl the bar up toward your shoulders.", "Squeeze the biceps at the top.", "Lower slowly until arms are straight."], ["Bar ko kandhon ki taraf modiye.", "Upar biceps ko daba kar rakhiye.", "Haath seedhe hone tak dheere neeche laiye."]],
    ["Breathe out as you curl. Breathe in as you lower.", "Modte waqt saans bahar, neeche laate waqt saans andar."],
    [["Swinging the back to lift.", "Moving the elbows forward.", "Dropping the bar quickly."], ["Peeth jhula kar uthana.", "Kohniyan aage karna.", "Bar ko jaldi se girana."]],
    ["Keep elbows pinned at your sides. Feel the biceps stretch at the bottom.", "Kohniyan side mein chipki rakhein. Neeche biceps ka khinchav mehsoos karein."],
    ["Use dumbbells or an EZ bar with a lighter weight.", "Dumbbell ya EZ bar aur halka weight lijiye."],
  ),
  "leg-press": g(
    ["Sit with your back flat on the pad. Feet shoulder-width apart in the middle of the platform.", "Peeth pad par seedhi rakhkar baithiye. Pair kandhon ki chaudai par platform ke beech mein."],
    [["Release the safety handles and lower the platform until knees are at about 90 degrees.", "Push through your heels to straighten the legs.", "Stop just before the knees lock."], ["Safety handle chhodiye aur platform ko neeche laiye jab tak ghutne lagbhag 90 degree par na aa jayein.", "Edi se dhakelkar taangein seedhi kijiye.", "Ghutne lock hone se pehle ruk jaiye."]],
    ["Breathe in as you lower. Breathe out as you push.", "Neeche laate waqt saans andar, dhakelte waqt saans bahar."],
    [["Lifting the hips off the seat.", "Locking the knees at the top.", "Letting the knees fall inward."], ["Kamar seat se uthana.", "Upar ghutne lock karna.", "Ghutne andar girna."]],
    ["Keep your whole foot flat and push evenly through the heel and mid-foot.", "Poora pair flat rakhein aur edi aur beech ke hisse se barabar dhakeliye."],
    ["Use a light weight and a shorter range until the movement feels easy.", "Halka weight aur chhoti range se shuru karein jab tak movement aasan na lage."],
  ),
  "romanian-deadlift": g(
    ["Stand holding the bar at your thighs. Feet hip-width apart, a soft bend in the knees.", "Bar ko jaangh par pakad kar khade hoiye. Pair kamar ki chaudai par, ghutne thode mude hue."],
    [["Push your hips back and slide the bar down your legs.", "Stop when you feel a stretch behind the thighs.", "Drive the hips forward to stand tall."], ["Kamar peeche dhakeliye aur bar ko taangon par neeche sarkaiye.", "Jaangh ke peeche khinchav mehsoos ho to ruk jaiye.", "Kamar aage dhakelkar seedhe khade ho jaiye."]],
    ["Breathe in as you lower. Breathe out as you stand.", "Neeche jaate waqt saans andar, khade hote waqt saans bahar."],
    [["Rounding the back.", "Bending the knees too much so it becomes a squat.", "Letting the bar drift away from the legs."], ["Peeth gol karna.", "Ghutne zyada modna jisse squat ban jaye.", "Bar ko taangon se door jaane dena."]],
    ["Think of closing a car door with your hips.", "Socho ki kamar se car ka darwaza band kar rahe hain."],
    ["Practise with light dumbbells and ask a trainer to check your back position.", "Halke dumbbell se practice kijiye aur trainer se peeth ki position check karwaiye."],
  ),
  "seated-cable-row": g(
    ["Sit tall with feet on the platform and knees slightly bent. Hold the handle with arms straight.", "Seedhe baithiye, pair platform par, ghutne thode mude hue. Handle ko seedhe haathon se pakadiye."],
    [["Pull the handle to your stomach, keeping your chest up.", "Squeeze your shoulder blades together.", "Let your arms stretch forward slowly."], ["Chest upar rakhte hue handle ko pet tak kheenchiye.", "Shoulder blades ko paas laiye.", "Haathon ko dheere se aage jaane dein."]],
    ["Breathe out as you pull. Breathe in as you return.", "Kheenchte waqt saans bahar, wapas jaate waqt saans andar."],
    [["Rocking the body back and forth.", "Shrugging the shoulders.", "Rounding the back at the start."], ["Body ko aage peeche jhulana.", "Kandhe uthana.", "Shuru mein peeth gol karna."]],
    ["Pull with the elbows, and pause for one second at the end.", "Kohniyon se kheenchiye, aur ant mein ek second rukiye."],
    ["Use a lighter weight and a shorter pull.", "Halka weight aur chhota pull lijiye."],
  ),
  crunch: g(
    ["Lie on your back, knees bent, feet flat. Hands lightly behind your head or crossed on the chest.", "Peeth ke bal letiye, ghutne mude hue, pair zameen par. Haath sir ke peeche halke se ya seene par."],
    [["Lift your shoulders off the floor using your abs.", "Pause at the top.", "Lower slowly without resting your head."], ["Abs ki madad se kandhe zameen se uthaiye.", "Upar ek pal rukiye.", "Sir ko tikaye bina dheere se neeche laiye."]],
    ["Breathe out as you lift. Breathe in as you lower.", "Uthate waqt saans bahar, neeche laate waqt saans andar."],
    [["Pulling on the neck.", "Using momentum.", "Lifting the whole back off the floor."], ["Gardan ko kheenchna.", "Jhatke se uthana.", "Poori peeth ko zameen se uthana."]],
    ["Keep a small gap between chin and chest, like holding an orange.", "Thodi aur seene ke beech santre jitna gap rakhein."],
    ["Do smaller lifts, and stop when the stomach muscles feel tired.", "Chhote lift kijiye, aur pet ki muscle thakne par ruk jaiye."],
  ),
  "treadmill-walk-or-run": g(
    ["Stand on the side rails, start the belt slowly, then step on and hold the rails only to get balanced.", "Side rails par khade hoiye, belt dheere chalaiye, phir chadhiye aur sirf balance ke liye rail pakadiye."],
    [["Walk for 3 to 5 minutes to warm up.", "Raise the speed or incline slowly to the pace you want.", "Cool down by slowing for the last 3 minutes."], ["Warm up ke liye 3 se 5 minute chaliye.", "Speed ya incline dheere dheere apni pace tak badhaiye.", "Aakhri 3 minute speed ghata kar cool down kijiye."]],
    ["Breathe in a steady rhythm. You should be able to speak in short sentences.", "Barabar rhythm mein saans lijiye. Chhote vaakya bol sakein, itni pace rakhein."],
    [["Holding the rails the whole time.", "Starting too fast.", "Looking down at your feet."], ["Poore time rail pakadna.", "Bahut tez shuru karna.", "Pairon ko dekhte rehna."]],
    ["Look ahead, keep shoulders relaxed and land softly.", "Aage dekhiye, kandhe dheele rakhiye aur halke se pair rakhiye."],
    ["Start with a slow walk for 10 minutes and add a little each week.", "10 minute dheemi chaal se shuru karein aur har hafte thoda badhaiye."],
  ),
};

// name | body part | equipment | level
const raw = `
Barbell bench press|chest|barbell|intermediate
Incline dumbbell press|chest|dumbbell|intermediate
Flat dumbbell press|chest|dumbbell|beginner
Chest fly with dumbbells|chest|dumbbell|beginner
Cable crossover|chest|cable|intermediate
Push-up|chest|bodyweight|beginner
Machine chest press|chest|machine|beginner
Pec deck fly|chest|machine|beginner
Dips (chest focus)|chest|bodyweight|intermediate
Lat pulldown|back|cable|beginner
Pull-up|back|bodyweight|advanced
Assisted pull-up|back|machine|beginner
Seated cable row|back|cable|beginner
Barbell bent-over row|back|barbell|intermediate
One-arm dumbbell row|back|dumbbell|beginner
T-bar row|back|machine|intermediate
Deadlift|back|barbell|advanced
Back extension|back|other|beginner
Face pull|back|cable|beginner
Overhead barbell press|shoulders|barbell|intermediate
Seated dumbbell shoulder press|shoulders|dumbbell|beginner
Lateral raise|shoulders|dumbbell|beginner
Front raise|shoulders|dumbbell|beginner
Rear delt fly|shoulders|dumbbell|beginner
Arnold press|shoulders|dumbbell|intermediate
Upright row|shoulders|barbell|intermediate
Dumbbell shrug|shoulders|dumbbell|beginner
Barbell curl|biceps|barbell|beginner
Dumbbell curl|biceps|dumbbell|beginner
Hammer curl|biceps|dumbbell|beginner
Incline dumbbell curl|biceps|dumbbell|intermediate
Preacher curl|biceps|barbell|intermediate
Cable curl|biceps|cable|beginner
Concentration curl|biceps|dumbbell|beginner
Triceps pushdown|triceps|cable|beginner
Overhead dumbbell extension|triceps|dumbbell|beginner
Skull crusher|triceps|barbell|intermediate
Close-grip bench press|triceps|barbell|intermediate
Bench dips|triceps|bodyweight|beginner
Cable overhead extension|triceps|cable|beginner
Triceps kickback|triceps|dumbbell|beginner
Barbell back squat|legs|barbell|intermediate
Goblet squat|legs|dumbbell|beginner
Bodyweight squat|legs|bodyweight|beginner
Leg press|legs|machine|beginner
Leg extension|legs|machine|beginner
Leg curl|legs|machine|beginner
Romanian deadlift|legs|barbell|intermediate
Walking lunge|legs|dumbbell|beginner
Bulgarian split squat|legs|dumbbell|intermediate
Hip thrust|legs|barbell|intermediate
Glute bridge|legs|bodyweight|beginner
Standing calf raise|legs|machine|beginner
Seated calf raise|legs|machine|beginner
Hack squat|legs|machine|intermediate
Plank|core|bodyweight|beginner
Crunch|core|bodyweight|beginner
Bicycle crunch|core|bodyweight|beginner
Hanging knee raise|core|other|intermediate
Leg raise|core|bodyweight|intermediate
Russian twist|core|bodyweight|beginner
Cable crunch|core|cable|intermediate
Mountain climber|core|bodyweight|beginner
Ab wheel rollout|core|other|advanced
Treadmill walk or run|cardio|machine|beginner
Stationary cycle|cardio|machine|beginner
Elliptical|cardio|machine|beginner
Rowing machine|cardio|machine|beginner
Skipping rope|cardio|other|beginner
Burpee|fullBody|bodyweight|intermediate
Jumping jacks|fullBody|bodyweight|beginner
Battle ropes|fullBody|other|intermediate
Kettlebell swing|fullBody|other|intermediate
Farmer's carry|fullBody|other|beginner
`;

export const exercises: Exercise[] = raw
  .trim()
  .split("\n")
  .map((line) => {
    const [name, bodyPart, equipment, level] = line.split("|");
    const id = slug(name);
    const guide = guides[id];
    return { id, name, bodyPart: bodyPart as BodyPart, equipment: equipment as Equipment, level: level as Level, status: guide ? "reviewed" : "draft", guide };
  });

export const getExercise = (id: string) => exercises.find((e) => e.id === id);
export const bodyParts: BodyPart[] = ["chest", "back", "shoulders", "biceps", "triceps", "legs", "core", "cardio", "fullBody"];
