/**
 * BareForm 90 — Structured Exercise Database (Phase 1: Custom Plan Builder)
 * =========================================================================
 * - Strictly 2 main categories: "Upper Body" (65) and "Lower Body" (60)
 * - Total: 125 distinct, age-appropriate exercises (zero machines required)
 * - Preserves all 45 legacy V2 exercise IDs for seamless localStorage compatibility
 * - Exposes reusable search, filter, detail, replacement, and workout-assembly helpers
 *   on window.BAREFORM_EXERCISE_DB
 */
(function (global) {
  'use strict';

  const CATEGORIES = Object.freeze(['Upper Body', 'Lower Body']);

  const MUSCLE_GROUPS = Object.freeze({
    'Upper Body': Object.freeze([
      'Chest',
      'Back',
      'Shoulders',
      'Biceps',
      'Triceps',
      'Forearms',
      'Abdominal Muscles',
      'Obliques'
    ]),
    'Lower Body': Object.freeze([
      'Quadriceps',
      'Hamstrings',
      'Glutes',
      'Calves',
      'Hip Muscles'
    ])
  });

  const DIFFICULTY_LEVELS = Object.freeze(['Beginner', 'Intermediate', 'Advanced']);

  const EQUIPMENT_OPTIONS = Object.freeze([
    'No Equipment',
    'Pull-Up Bar',
    'Resistance Bands',
    'Dumbbells'
  ]);

  const EXERCISES = [
  {
    "id": "pushup_incline",
    "name": "Incline Push-Ups",
    "category": "Upper Body",
    "primaryMuscleGroup": "Chest",
    "secondaryMuscleGroups": [
      "Shoulders",
      "Triceps",
      "Abdominal Muscles"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "No Equipment",
    "description": "An elevated push-up variation that reduces upper-body load so beginners can build strict pressing mechanics and core tension.",
    "instructions": [
      "Place both hands slightly wider than shoulder-width on a sturdy, immovable elevated surface such as a low wall or heavy bench.",
      "Step your feet back into a straight diagonal line from head to heels and brace your abdominal muscles and glutes.",
      "Lower your chest smoothly toward the edge of the surface while keeping your elbows angled about 45 degrees from your torso.",
      "Press evenly through both palms to return to full arm extension without letting your hips sag."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "10–15 reps",
    "suggestedRest": "60 sec",
    "alternatives": [
      "ub_wall_pushup",
      "pushup_knee",
      "pushup_std"
    ],
    "pattern": "push",
    "muscles": "Chest, Shoulders, Triceps, Abdominal Muscles",
    "equip": "bodyweight",
    "difficulty": 1,
    "repMin": 10,
    "repMax": 15,
    "timed": false,
    "restSec": 60,
    "mistakes": "Letting hips sag, flaring elbows to 90 degrees, or using an unstable chair that can slide.",
    "regression": "Wall Push-Ups",
    "progression": "Standard Push-Ups",
    "safety": "Only use a solid, immovable elevated surface; switch to Knee Push-Ups on the floor if unsure."
  },
  {
    "id": "pushup_knee",
    "name": "Knee Push-Ups",
    "category": "Upper Body",
    "primaryMuscleGroup": "Chest",
    "secondaryMuscleGroups": [
      "Triceps",
      "Shoulders",
      "Abdominal Muscles"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "No Equipment",
    "description": "A floor-based beginner pressing movement that builds chest and tricep strength while teaching full-body bracing.",
    "instructions": [
      "Kneel on a mat or folded towel and place your hands slightly wider than shoulder-width on the floor.",
      "Shift your hips forward until your body forms a straight line from shoulders to knees.",
      "Lower your chest with control toward the floor, keeping your elbows tucked at roughly 45 degrees.",
      "Drive through your palms to press back up to straight arms while maintaining a braced core."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "10–15 reps",
    "suggestedRest": "60 sec",
    "alternatives": [
      "pushup_incline",
      "ub_wall_pushup",
      "pushup_std"
    ],
    "pattern": "push",
    "muscles": "Chest, Triceps, Shoulders, Abdominal Muscles",
    "equip": "bodyweight",
    "difficulty": 1,
    "repMin": 10,
    "repMax": 15,
    "timed": false,
    "restSec": 60,
    "mistakes": "Pushing hips back into a tabletop position or rushing the lowering phase.",
    "regression": "Wall Push-Ups",
    "progression": "Standard Push-Ups",
    "safety": "Pad your knees with a mat or folded towel on hard floors."
  },
  {
    "id": "pushup_std",
    "name": "Standard Push-Ups",
    "category": "Upper Body",
    "primaryMuscleGroup": "Chest",
    "secondaryMuscleGroups": [
      "Shoulders",
      "Triceps",
      "Abdominal Muscles"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "No Equipment",
    "description": "The foundational horizontal bodyweight press for building chest, front shoulder, tricep, and trunk stability.",
    "instructions": [
      "Set your hands slightly wider than shoulder-width beneath your chest and extend your legs into a firm high plank.",
      "Squeeze your glutes and brace your abdominal muscles so your spine stays completely neutral.",
      "Lower your chest in a controlled 2-second descent until it hovers just above the floor with elbows at ~45 degrees.",
      "Press forcefully through your palms back to full lockout without shrugging your shoulders."
    ],
    "suggestedSets": "3–4 sets",
    "suggestedRepsOrDuration": "8–14 reps",
    "suggestedRest": "60 sec",
    "alternatives": [
      "pushup_incline",
      "ub_wide_pushup",
      "db_floor_press"
    ],
    "pattern": "push",
    "muscles": "Chest, Shoulders, Triceps, Abdominal Muscles",
    "equip": "bodyweight",
    "difficulty": 2,
    "repMin": 8,
    "repMax": 14,
    "timed": false,
    "restSec": 60,
    "mistakes": "Dropping the head forward, sagging the lower back, or cutting depth short.",
    "regression": "Incline or Knee Push-Ups",
    "progression": "Decline Push-Ups",
    "safety": "Keep wrists neutral; use push-up handles or padded fists on a mat if wrists feel sensitive."
  },
  {
    "id": "pushup_decline",
    "name": "Decline Push-Ups",
    "category": "Upper Body",
    "primaryMuscleGroup": "Chest",
    "secondaryMuscleGroups": [
      "Shoulders",
      "Triceps",
      "Abdominal Muscles"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "No Equipment",
    "description": "A feet-elevated push-up variation that shifts extra pressing demand onto the upper chest and front shoulders.",
    "instructions": [
      "Place the balls of your feet on a sturdy, non-slip low step or platform and set your hands slightly wider than shoulders on the floor.",
      "Brace your abdominal muscles and glutes tightly to prevent your lower back from arching.",
      "Lower your upper chest smoothly toward the floor with elbows tracking about 45 degrees back.",
      "Press steadily back to full arm extension while keeping your torso rigid."
    ],
    "suggestedSets": "3–4 sets",
    "suggestedRepsOrDuration": "8–12 reps",
    "suggestedRest": "75 sec",
    "alternatives": [
      "pushup_std",
      "pushup_pike",
      "db_floor_press"
    ],
    "pattern": "push",
    "muscles": "Chest, Shoulders, Triceps, Abdominal Muscles",
    "equip": "bodyweight",
    "difficulty": 2,
    "repMin": 8,
    "repMax": 12,
    "timed": false,
    "restSec": 75,
    "mistakes": "Arching the lower back under load or using an unstable, rolling foot platform.",
    "regression": "Standard Push-Ups",
    "progression": "Pike Push-Ups",
    "safety": "Verify the foot platform cannot tip or slide before starting your set."
  },
  {
    "id": "pushup_archer",
    "name": "Archer Push-Ups",
    "category": "Upper Body",
    "primaryMuscleGroup": "Chest",
    "secondaryMuscleGroups": [
      "Shoulders",
      "Triceps",
      "Abdominal Muscles"
    ],
    "difficultyLevel": "Advanced",
    "equipment": "No Equipment",
    "description": "A unilateral-biased push-up progression that loads one side of the chest and arm more heavily while the opposite arm assists.",
    "instructions": [
      "Start in a wide push-up stance with hands placed well outside shoulder width and fingers angled slightly outward.",
      "Brace your core and shift your weight over your right hand as you bend your right elbow, keeping your left arm straight.",
      "Lower your chest smoothly toward your right hand without twisting your hips.",
      "Press back to the center and repeat smoothly on the opposite side."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "6–10 reps (total)",
    "suggestedRest": "75 sec",
    "alternatives": [
      "pushup_std",
      "ub_wide_pushup",
      "pushup_decline"
    ],
    "pattern": "push",
    "muscles": "Chest, Shoulders, Triceps, Abdominal Muscles",
    "equip": "bodyweight",
    "difficulty": 3,
    "repMin": 6,
    "repMax": 10,
    "timed": false,
    "restSec": 75,
    "mistakes": "Twisting the hips sideways or bending both elbows equally instead of shifting weight.",
    "regression": "Wide-Grip Push-Ups",
    "progression": "Slow Tempo Archer Push-Ups",
    "safety": "Warm up shoulders and wrists thoroughly; stop if you feel front-shoulder pinching."
  },
  {
    "id": "ub_wall_pushup",
    "name": "Wall Push-Ups",
    "category": "Upper Body",
    "primaryMuscleGroup": "Chest",
    "secondaryMuscleGroups": [
      "Shoulders",
      "Triceps"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "No Equipment",
    "description": "An accessible standing push-up variation ideal for absolute beginners learning shoulder control and pressing alignment.",
    "instructions": [
      "Stand facing a solid wall at arm’s length and place your palms flat against it at chest height, slightly wider than shoulders.",
      "Keep your body straight from head to heels with your abdominal muscles lightly braced.",
      "Bend your elbows at a 45-degree angle to bring your chest slowly toward the wall.",
      "Push back smoothly until your arms are straight without locking elbows aggressively."
    ],
    "suggestedSets": "2–3 sets",
    "suggestedRepsOrDuration": "12–18 reps",
    "suggestedRest": "45 sec",
    "alternatives": [
      "pushup_incline",
      "pushup_knee",
      "ub_band_chest_press"
    ],
    "pattern": "push",
    "muscles": "Chest, Shoulders, Triceps",
    "equip": "bodyweight",
    "difficulty": 1,
    "repMin": 12,
    "repMax": 18,
    "timed": false,
    "restSec": 45,
    "mistakes": "Standing too close to the wall or shrugging the shoulders toward the ears.",
    "regression": "Shorter-Range Wall Push-Ups",
    "progression": "Incline Push-Ups",
    "safety": "Wear grippy footwear or train barefoot on a non-slip surface so feet do not slide."
  },
  {
    "id": "ub_wide_pushup",
    "name": "Wide-Grip Push-Ups",
    "category": "Upper Body",
    "primaryMuscleGroup": "Chest",
    "secondaryMuscleGroups": [
      "Shoulders",
      "Triceps",
      "Abdominal Muscles"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "No Equipment",
    "description": "A wider hand placement push-up that increases stretch and horizontal adduction focus across the chest.",
    "instructions": [
      "Assume a high plank with hands placed noticeably wider than shoulder-width and fingers turned slightly out.",
      "Brace your core and squeeze your glutes to lock in a straight body line.",
      "Lower your chest smoothly until elbows reach roughly 90 degrees while keeping shoulders away from your ears.",
      "Press firmly through the floor to return to the top position."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "8–14 reps",
    "suggestedRest": "60 sec",
    "alternatives": [
      "pushup_std",
      "ub_db_floor_fly",
      "pushup_archer"
    ],
    "pattern": "push",
    "muscles": "Chest, Shoulders, Triceps, Abdominal Muscles",
    "equip": "bodyweight",
    "difficulty": 2,
    "repMin": 8,
    "repMax": 14,
    "timed": false,
    "restSec": 60,
    "mistakes": "Setting hands excessively wide, which strains the front of the shoulder joint.",
    "regression": "Standard Push-Ups",
    "progression": "Archer Push-Ups",
    "safety": "Keep hand width comfortable; narrow your grip slightly if you feel shoulder discomfort."
  },
  {
    "id": "db_floor_press",
    "name": "Dumbbell Floor Press",
    "category": "Upper Body",
    "primaryMuscleGroup": "Chest",
    "secondaryMuscleGroups": [
      "Triceps",
      "Shoulders"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "Dumbbells",
    "description": "A joint-friendly supine dumbbell press where the floor naturally limits elbow depth and protects the shoulders.",
    "instructions": [
      "Lie on your back with knees bent, feet flat on the floor, and a dumbbell held in each hand over your chest.",
      "Set your shoulder blades flat against the floor and angle your elbows roughly 45 degrees from your ribs.",
      "Lower both dumbbells under control until the backs of your upper arms lightly touch the floor.",
      "Pause for 1 second without bouncing, then press the dumbbells smoothly back over your mid-chest."
    ],
    "suggestedSets": "3–4 sets",
    "suggestedRepsOrDuration": "8–12 reps",
    "suggestedRest": "60 sec",
    "alternatives": [
      "ub_db_squeeze_press",
      "pushup_std",
      "ub_band_chest_press"
    ],
    "pattern": "push",
    "muscles": "Chest, Triceps, Shoulders",
    "equip": "dumbbells",
    "difficulty": 1,
    "repMin": 8,
    "repMax": 12,
    "timed": false,
    "restSec": 60,
    "mistakes": "Bouncing elbows off the floor or flaring upper arms straight out to 90 degrees.",
    "regression": "Lighter Dumbbell Floor Press",
    "progression": "Single-Arm Dumbbell Floor Press",
    "safety": "Roll dumbbells onto your thighs to get into and out of the floor position safely."
  },
  {
    "id": "ub_db_floor_fly",
    "name": "Dumbbell Floor Chest Flyes",
    "category": "Upper Body",
    "primaryMuscleGroup": "Chest",
    "secondaryMuscleGroups": [
      "Shoulders"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "Dumbbells",
    "description": "An isolation chest movement performed on the floor so the ground prevents overstretching the shoulder capsules.",
    "instructions": [
      "Lie on your back with knees bent and hold light-to-moderate dumbbells above your chest with palms facing each other.",
      "Maintain a soft, fixed bend in both elbows throughout the movement.",
      "Open your arms slowly out to the sides in a wide arc until the backs of your upper arms gently contact the floor.",
      "Squeeze your chest to bring the dumbbells back together above your sternum."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "10–14 reps",
    "suggestedRest": "60 sec",
    "alternatives": [
      "db_floor_press",
      "ub_wide_pushup",
      "ub_band_chest_press"
    ],
    "pattern": "push",
    "muscles": "Chest, Shoulders",
    "equip": "dumbbells",
    "difficulty": 2,
    "repMin": 10,
    "repMax": 14,
    "timed": false,
    "restSec": 60,
    "mistakes": "Using overly heavy dumbbells or turning the fly into a press by bending elbows deeply.",
    "regression": "Lighter Dumbbell Floor Flyes",
    "progression": "Slow 3-Second Eccentric Floor Flyes",
    "safety": "Choose conservative weights so your shoulders stay completely controlled at the bottom."
  },
  {
    "id": "ub_db_squeeze_press",
    "name": "Dumbbell Squeeze Floor Press",
    "category": "Upper Body",
    "primaryMuscleGroup": "Chest",
    "secondaryMuscleGroups": [
      "Triceps",
      "Shoulders"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "Dumbbells",
    "description": "A close-grip floor press where pressing the dumbbells together creates continuous inner-chest and tricep tension.",
    "instructions": [
      "Lie on your back with knees bent and hold two dumbbells pressed firmly together over the center of your chest, palms facing each other.",
      "Maintain steady inward pressure between the dumbbells throughout the entire set.",
      "Lower the pair smoothly toward your lower chest while keeping elbows tucked close to your torso.",
      "Press straight back up to full extension while squeezing your chest hard at the top."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "10–14 reps",
    "suggestedRest": "60 sec",
    "alternatives": [
      "db_floor_press",
      "pushup_diamond",
      "ub_db_floor_fly"
    ],
    "pattern": "push",
    "muscles": "Chest, Triceps, Shoulders",
    "equip": "dumbbells",
    "difficulty": 2,
    "repMin": 10,
    "repMax": 14,
    "timed": false,
    "restSec": 60,
    "mistakes": "Letting the dumbbells drift apart or rushing the lowering phase.",
    "regression": "Dumbbell Floor Press",
    "progression": "Tempo Pause Squeeze Press",
    "safety": "Keep wrists straight and controlled so the dumbbells do not pinch your fingers."
  },
  {
    "id": "ub_band_chest_press",
    "name": "Resistance Band Chest Press",
    "category": "Upper Body",
    "primaryMuscleGroup": "Chest",
    "secondaryMuscleGroups": [
      "Shoulders",
      "Triceps",
      "Abdominal Muscles"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "Resistance Bands",
    "description": "A standing horizontal press using a resistance band wrapped behind the upper back for smooth, joint-friendly chest tension.",
    "instructions": [
      "Loop a resistance band across your upper back beneath your shoulder blades and grip the ends at chest height.",
      "Adopt a staggered stance with knees soft and core braced for balance.",
      "Press both hands forward until your arms are extended in front of your chest, squeezing your pecs.",
      "Control the band slowly back to your chest without letting your shoulders roll forward."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "12–16 reps",
    "suggestedRest": "45 sec",
    "alternatives": [
      "pushup_incline",
      "db_floor_press",
      "pushup_std"
    ],
    "pattern": "push",
    "muscles": "Chest, Shoulders, Triceps, Abdominal Muscles",
    "equip": "bands",
    "difficulty": 1,
    "repMin": 12,
    "repMax": 16,
    "timed": false,
    "restSec": 45,
    "mistakes": "Letting the band snap your arms backward or arching the lower back.",
    "regression": "Lighter Resistance Band",
    "progression": "Single-Arm Band Chest Press",
    "safety": "Inspect the band for nicks or tears before use and keep it securely below your neck."
  },
  {
    "id": "bw_superman_pull",
    "name": "Prone Superman Lat Pulls",
    "category": "Upper Body",
    "primaryMuscleGroup": "Back",
    "secondaryMuscleGroups": [
      "Shoulders",
      "Glutes"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "No Equipment",
    "description": "A zero-equipment floor pulling movement that strengthens the lats, mid-back, and spinal extensors with no gear.",
    "instructions": [
      "Lie face down on a mat with arms extended straight overhead and toes resting lightly on the floor.",
      "Lift your chest slightly off the mat while keeping your gaze down and neck neutral.",
      "Drive your elbows down and back toward your ribs, squeezing your shoulder blades together for 2 seconds.",
      "Extend your arms smoothly overhead again under full control."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "10–15 reps",
    "suggestedRest": "45 sec",
    "alternatives": [
      "bw_ytw",
      "bw_rev_snow_angel",
      "ub_band_lat_pulldown"
    ],
    "pattern": "pull",
    "muscles": "Back, Shoulders, Glutes",
    "equip": "bodyweight",
    "difficulty": 1,
    "repMin": 10,
    "repMax": 15,
    "timed": false,
    "restSec": 45,
    "mistakes": "Cranking the neck upward or rushing reps without pausing to squeeze the back.",
    "regression": "Alternating Single-Arm Prone Pulls",
    "progression": "Prone Lat Pulls with 3-Second Hold",
    "safety": "Keep your forehead facing the mat to avoid unnecessary neck strain."
  },
  {
    "id": "bw_ytw",
    "name": "Prone Y-T-W Raises",
    "category": "Upper Body",
    "primaryMuscleGroup": "Back",
    "secondaryMuscleGroups": [
      "Shoulders"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "No Equipment",
    "description": "A postural upper-back sequence targeting the mid and lower traps, rhomboids, and rear deltoids.",
    "instructions": [
      "Lie face down on a mat with your forehead resting lightly on a folded towel.",
      "Raise straight arms into a Y shape overhead with thumbs pointing up, pause briefly, and lower.",
      "Move arms out to the sides into a T shape and lift while squeezing your shoulder blades together.",
      "Bend elbows into a W shape by your ribs, lift and squeeze, then lower to complete 1 full cycle."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "8–12 cycles",
    "suggestedRest": "45 sec",
    "alternatives": [
      "bw_rev_snow_angel",
      "ub_band_pull_apart",
      "db_rear_fly"
    ],
    "pattern": "pull",
    "muscles": "Back, Shoulders",
    "equip": "bodyweight",
    "difficulty": 1,
    "repMin": 8,
    "repMax": 12,
    "timed": false,
    "restSec": 45,
    "mistakes": "Shrugging the shoulders toward the ears or jerking up using lower-back momentum.",
    "regression": "Standing Bent-Over Y-T-W",
    "progression": "Slow 2-Second Pause Y-T-W",
    "safety": "Zero joint strain; keep every phase slow and deliberate."
  },
  {
    "id": "bw_rev_snow_angel",
    "name": "Reverse Snow Angels",
    "category": "Upper Body",
    "primaryMuscleGroup": "Back",
    "secondaryMuscleGroups": [
      "Shoulders"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "No Equipment",
    "description": "A continuous floor-based scapular retraction drill that builds endurance across the upper back and rear shoulders.",
    "instructions": [
      "Lie face down with arms resting alongside your thighs, palms facing down, and neck neutral.",
      "Lift your chest slightly and raise your hands a few inches off the floor.",
      "Sweep your straight arms slowly in a wide arc overhead while rotating palms inward toward each other.",
      "Reverse the arc back to your sides while keeping your hands off the mat."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "10–14 reps",
    "suggestedRest": "45 sec",
    "alternatives": [
      "bw_ytw",
      "bw_superman_pull",
      "ub_band_pull_apart"
    ],
    "pattern": "pull",
    "muscles": "Back, Shoulders",
    "equip": "bodyweight",
    "difficulty": 1,
    "repMin": 10,
    "repMax": 14,
    "timed": false,
    "restSec": 45,
    "mistakes": "Letting hands drag on the floor or lifting the legs excessively.",
    "regression": "Shorter-Range Reverse Snow Angels",
    "progression": "Slow Tempo Reverse Snow Angels",
    "safety": "Move smoothly and stop if you feel lower-back tightness."
  },
  {
    "id": "bw_floor_pull_slide",
    "name": "Floor Towel Lat Slides",
    "category": "Upper Body",
    "primaryMuscleGroup": "Back",
    "secondaryMuscleGroups": [
      "Abdominal Muscles",
      "Shoulders"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "No Equipment",
    "description": "A clever bodyweight pulling exercise on a smooth floor that mimics a pullover/pulldown motion using only a towel.",
    "instructions": [
      "Lie face down on a clean, smooth floor with your torso and hips resting on a folded towel and hands planted ahead of your head.",
      "Brace your abdominal muscles and press your palms firmly into the floor.",
      "Pull your chest forward between your arms by driving your elbows back with your lats.",
      "Push yourself smoothly back to the starting extended position and repeat."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "8–12 reps",
    "suggestedRest": "60 sec",
    "alternatives": [
      "bw_superman_pull",
      "bw_iso_towel_row",
      "ub_band_lat_pulldown"
    ],
    "pattern": "pull",
    "muscles": "Back, Abdominal Muscles, Shoulders",
    "equip": "bodyweight",
    "difficulty": 2,
    "repMin": 8,
    "repMax": 12,
    "timed": false,
    "restSec": 60,
    "mistakes": "Pushing with the toes instead of pulling through the lats and arms.",
    "regression": "Prone Superman Lat Pulls",
    "progression": "Slow Eccentric Floor Towel Slides",
    "safety": "Clear the floor surface first; requires no unstable furniture or doors."
  },
  {
    "id": "bw_iso_towel_row",
    "name": "Isometric Towel Bent-Over Row",
    "category": "Upper Body",
    "primaryMuscleGroup": "Back",
    "secondaryMuscleGroups": [
      "Biceps",
      "Forearms"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "No Equipment",
    "description": "A self-resisted isometric rowing exercise using a sturdy bath towel to build mid-back and pulling strength anywhere.",
    "instructions": [
      "Loop the middle of a sturdy bath towel under one foot and grip each end firmly.",
      "Hinge your hips back roughly 45 degrees with a flat back and braced core.",
      "Pull your elbows back smoothly against your own leg resistance, squeezing your mid-back hard for 5 seconds.",
      "Release tension with control for 1–2 seconds before starting the next repetition."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "8–12 reps (5s pull)",
    "suggestedRest": "60 sec",
    "alternatives": [
      "ub_band_seated_row",
      "db_row",
      "bw_floor_pull_slide"
    ],
    "pattern": "pull",
    "muscles": "Back, Biceps, Forearms",
    "equip": "bodyweight",
    "difficulty": 2,
    "repMin": 8,
    "repMax": 12,
    "timed": false,
    "restSec": 60,
    "mistakes": "Rounding the lower back or shrugging shoulders up toward the neck.",
    "regression": "Lighter-Tension Isometric Pulls",
    "progression": "8-Second Isometric Towel Rows",
    "safety": "Keep your spine completely neutral and use a strong, tear-free towel."
  },
  {
    "id": "bar_scap_pull",
    "name": "Scapular Pull-Ups",
    "category": "Upper Body",
    "primaryMuscleGroup": "Back",
    "secondaryMuscleGroups": [
      "Forearms",
      "Shoulders"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "Pull-Up Bar",
    "description": "A foundational bar-hanging drill that teaches proper shoulder-blade depression before progressing to full pull-ups.",
    "instructions": [
      "Grip a securely mounted pull-up bar slightly wider than shoulder-width and hang with straight arms.",
      "Keeping your elbows completely straight, pull your shoulder blades down and back to lift your chest slightly.",
      "Hold the engaged top position for 1–2 seconds while keeping your core braced.",
      "Lower smoothly back into a controlled active hang without swinging."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "8–14 reps",
    "suggestedRest": "60 sec",
    "alternatives": [
      "ub_bar_dead_hang",
      "bar_neg_pullup",
      "ub_band_lat_pulldown"
    ],
    "pattern": "pull",
    "muscles": "Back, Forearms, Shoulders",
    "equip": "pullup",
    "difficulty": 1,
    "repMin": 8,
    "repMax": 14,
    "timed": false,
    "restSec": 60,
    "mistakes": "Bending the elbows or swinging the legs to create momentum.",
    "regression": "Pull-Up Bar Dead Hang",
    "progression": "Slow Negative Pull-Ups",
    "safety": "Confirm your pull-up bar is securely anchored before supporting your full weight."
  },
  {
    "id": "bar_neg_pullup",
    "name": "Slow Negative Pull-Ups",
    "category": "Upper Body",
    "primaryMuscleGroup": "Back",
    "secondaryMuscleGroups": [
      "Biceps",
      "Forearms"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "Pull-Up Bar",
    "description": "An eccentric pull-up progression that builds the exact lat and arm strength required for strict unassisted pull-ups.",
    "instructions": [
      "Step up from a sturdy box or jump gently to reach the top of a pull-up with your chin comfortably over the bar.",
      "Brace your core and pack your shoulder blades down and back.",
      "Lower your body under strict control over a full 4–5 seconds until your arms are fully extended.",
      "Reset cleanly from the floor or step before performing the next controlled descent."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "5–8 reps",
    "suggestedRest": "75 sec",
    "alternatives": [
      "bar_scap_pull",
      "bar_chinup",
      "bar_pullup"
    ],
    "pattern": "pull",
    "muscles": "Back, Biceps, Forearms",
    "equip": "pullup",
    "difficulty": 2,
    "repMin": 5,
    "repMax": 8,
    "timed": false,
    "restSec": 75,
    "mistakes": "Dropping quickly through the bottom half or shrugging shoulders at the bottom.",
    "regression": "Scapular Pull-Ups",
    "progression": "Chin-Ups",
    "safety": "Check bar stability and keep the landing area beneath you completely clear."
  },
  {
    "id": "bar_pullup",
    "name": "Overhand Pull-Ups",
    "category": "Upper Body",
    "primaryMuscleGroup": "Back",
    "secondaryMuscleGroups": [
      "Biceps",
      "Forearms",
      "Abdominal Muscles"
    ],
    "difficultyLevel": "Advanced",
    "equipment": "Pull-Up Bar",
    "description": "The classic strict vertical pulling movement for developing lat width, upper-back thickness, and grip strength.",
    "instructions": [
      "Grip a secure pull-up bar slightly wider than shoulder-width with palms facing away from you.",
      "Engage your shoulder blades downward and brace your core with legs straight or slightly in front.",
      "Drive your elbows down toward your hips until your chin clears the bar cleanly.",
      "Lower under full control back to straight arms without bouncing at the bottom."
    ],
    "suggestedSets": "3–4 sets",
    "suggestedRepsOrDuration": "5–10 reps",
    "suggestedRest": "90 sec",
    "alternatives": [
      "bar_chinup",
      "bar_neg_pullup",
      "ub_bar_wide_pullup"
    ],
    "pattern": "pull",
    "muscles": "Back, Biceps, Forearms, Abdominal Muscles",
    "equip": "pullup",
    "difficulty": 3,
    "repMin": 5,
    "repMax": 10,
    "timed": false,
    "restSec": 90,
    "mistakes": "Using kipping leg swings, doing half-reps, or craning the chin upward.",
    "regression": "Slow Negative Pull-Ups",
    "progression": "Wide-Grip Pull-Ups",
    "safety": "Always perform strict, controlled reps and verify pull-up bar security before every set."
  },
  {
    "id": "ub_bar_wide_pullup",
    "name": "Wide-Grip Pull-Ups",
    "category": "Upper Body",
    "primaryMuscleGroup": "Back",
    "secondaryMuscleGroups": [
      "Shoulders",
      "Forearms",
      "Biceps"
    ],
    "difficultyLevel": "Advanced",
    "equipment": "Pull-Up Bar",
    "description": "A wider-hand vertical pull variation emphasizing the outer lats and upper-back musculature.",
    "instructions": [
      "Hold a secure pull-up bar with an overhand grip roughly 1.5 times shoulder width.",
      "Start from an active hang with shoulder blades pulled down and core tight.",
      "Pull your chest smoothly toward the bar by driving your elbows downward and slightly inward.",
      "Lower with steady control all the way back to full extension."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "4–8 reps",
    "suggestedRest": "90 sec",
    "alternatives": [
      "bar_pullup",
      "ub_bar_commando_pullup",
      "ub_band_lat_pulldown"
    ],
    "pattern": "pull",
    "muscles": "Back, Shoulders, Forearms, Biceps",
    "equip": "pullup",
    "difficulty": 3,
    "repMin": 4,
    "repMax": 8,
    "timed": false,
    "restSec": 90,
    "mistakes": "Gripping so wide that range of motion shrinks or shoulders feel pinched.",
    "regression": "Overhand Pull-Ups",
    "progression": "Pause-Top Pull-Ups",
    "safety": "Avoid excessive grip width; stop if you feel sharp shoulder discomfort."
  },
  {
    "id": "ub_bar_commando_pullup",
    "name": "Commando Pull-Ups",
    "category": "Upper Body",
    "primaryMuscleGroup": "Back",
    "secondaryMuscleGroups": [
      "Biceps",
      "Forearms",
      "Obliques"
    ],
    "difficultyLevel": "Advanced",
    "equipment": "Pull-Up Bar",
    "description": "A neutral-grip alternating pull-up performed sideways under the bar that challenges the lats, arms, and core stability.",
    "instructions": [
      "Stand sideways beneath a pull-up bar and grip it with one hand directly in front of the other, palms facing each other.",
      "Brace your core and pull your body straight up so your head passes to the left side of the bar.",
      "Lower under control to full arm extension.",
      "Pull up again passing to the right side of the bar, alternating sides evenly (switch lead hand next set)."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "6–10 reps",
    "suggestedRest": "90 sec",
    "alternatives": [
      "bar_pullup",
      "bar_chinup",
      "ub_bar_close_chinup"
    ],
    "pattern": "pull",
    "muscles": "Back, Biceps, Forearms, Obliques",
    "equip": "pullup",
    "difficulty": 3,
    "repMin": 6,
    "repMax": 10,
    "timed": false,
    "restSec": 90,
    "mistakes": "Swinging sideways or letting the chin collide with the bar.",
    "regression": "Chin-Ups",
    "progression": "Slow Tempo Commando Pull-Ups",
    "safety": "Keep your head clear of the bar and maintain strict control throughout."
  },
  {
    "id": "db_row",
    "name": "Dumbbell Bent-Over Rows",
    "category": "Upper Body",
    "primaryMuscleGroup": "Back",
    "secondaryMuscleGroups": [
      "Biceps",
      "Shoulders",
      "Forearms"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "Dumbbells",
    "description": "A staple bilateral dumbbell row that builds mid-back strength, posture, and hip-hinge stability.",
    "instructions": [
      "Hold a dumbbell in each hand, soften your knees, and hinge your hips back about 45 degrees with a flat spine.",
      "Let the dumbbells hang straight down from your shoulders with palms facing each other.",
      "Pull both dumbbells back toward your lower ribs while squeezing your shoulder blades together for 1 second.",
      "Lower the weights slowly back to full arm extension without letting your lower back round."
    ],
    "suggestedSets": "3–4 sets",
    "suggestedRepsOrDuration": "8–12 reps",
    "suggestedRest": "60 sec",
    "alternatives": [
      "ub_db_single_arm_row",
      "ub_band_seated_row",
      "bw_iso_towel_row"
    ],
    "pattern": "pull",
    "muscles": "Back, Biceps, Shoulders, Forearms",
    "equip": "dumbbells",
    "difficulty": 1,
    "repMin": 8,
    "repMax": 12,
    "timed": false,
    "restSec": 60,
    "mistakes": "Rounding the lower back or jerking the torso upright to lift the weights.",
    "regression": "Lighter Dumbbell Rows",
    "progression": "Single-Arm Supported Dumbbell Row",
    "safety": "Use a moderate weight that lets you keep a flat, pain-free lower back."
  },
  {
    "id": "ub_db_single_arm_row",
    "name": "Single-Arm Supported Dumbbell Row",
    "category": "Upper Body",
    "primaryMuscleGroup": "Back",
    "secondaryMuscleGroups": [
      "Biceps",
      "Forearms",
      "Obliques"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "Dumbbells",
    "description": "A unilateral rowing exercise that reduces lower-back fatigue and fixes side-to-side back strength imbalances.",
    "instructions": [
      "Take a staggered stance and brace your free hand firmly on your front thigh or a sturdy low surface for support.",
      "Hold a dumbbell in your working hand with your spine neutral and shoulders square to the floor.",
      "Row the dumbbell toward your hip pocket by driving your elbow straight back, pausing 1 second at the top.",
      "Lower slowly to a full stretch without twisting your torso, then switch sides after completing your reps."
    ],
    "suggestedSets": "3–4 sets",
    "suggestedRepsOrDuration": "8–12 reps/side",
    "suggestedRest": "60 sec",
    "alternatives": [
      "db_row",
      "ub_band_seated_row",
      "bw_iso_towel_row"
    ],
    "pattern": "pull",
    "muscles": "Back, Biceps, Forearms, Obliques",
    "equip": "dumbbells",
    "difficulty": 2,
    "repMin": 8,
    "repMax": 12,
    "timed": false,
    "restSec": 60,
    "mistakes": "Rotating the chest open excessively or shrugging the working shoulder.",
    "regression": "Dumbbell Bent-Over Rows",
    "progression": "Tempo 3-Second Single-Arm Row",
    "safety": "Keep your torso flat and avoid using wobbly furniture for hand support."
  },
  {
    "id": "ub_db_pullover",
    "name": "Dumbbell Floor Pullovers",
    "category": "Upper Body",
    "primaryMuscleGroup": "Back",
    "secondaryMuscleGroups": [
      "Chest",
      "Triceps",
      "Abdominal Muscles"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "Dumbbells",
    "description": "A supine overhead pulling arc that trains the lats and rib-cage stability safely from the floor.",
    "instructions": [
      "Lie on your back with knees bent, feet flat, and hold one dumbbell vertically with both hands over your chest.",
      "Brace your abdominal muscles so your lower back stays gently pressed toward the floor.",
      "With a slight bend in your elbows, slowly lower the dumbbell in an arc behind your head until it hovers just above the floor.",
      "Pull the dumbbell back over your chest using your lats without flaring your ribs."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "10–14 reps",
    "suggestedRest": "60 sec",
    "alternatives": [
      "bw_floor_pull_slide",
      "ub_band_lat_pulldown",
      "db_row"
    ],
    "pattern": "pull",
    "muscles": "Back, Chest, Triceps, Abdominal Muscles",
    "equip": "dumbbells",
    "difficulty": 2,
    "repMin": 10,
    "repMax": 14,
    "timed": false,
    "restSec": 60,
    "mistakes": "Arching the lower back off the floor or bending the elbows into a tricep extension.",
    "regression": "Lighter Dumbbell Pullover",
    "progression": "Slow Pause Floor Pullover",
    "safety": "Grip the dumbbell securely by the inner plate with both hands so it cannot slip."
  },
  {
    "id": "ub_band_seated_row",
    "name": "Resistance Band Seated Rows",
    "category": "Upper Body",
    "primaryMuscleGroup": "Back",
    "secondaryMuscleGroups": [
      "Biceps",
      "Shoulders",
      "Forearms"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "Resistance Bands",
    "description": "A controlled horizontal row performed seated on the floor with a resistance band looped around the feet.",
    "instructions": [
      "Sit tall on the floor with legs extended (knees slightly bent) and loop a resistance band securely around the arches of your feet.",
      "Hold one end in each hand with arms extended forward and shoulders relaxed down.",
      "Pull your elbows straight back past your ribs while squeezing your shoulder blades together for 1 second.",
      "Return slowly to the starting position while keeping your torso upright."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "12–16 reps",
    "suggestedRest": "45 sec",
    "alternatives": [
      "db_row",
      "bw_iso_towel_row",
      "ub_band_face_pull"
    ],
    "pattern": "pull",
    "muscles": "Back, Biceps, Shoulders, Forearms",
    "equip": "bands",
    "difficulty": 1,
    "repMin": 12,
    "repMax": 16,
    "timed": false,
    "restSec": 45,
    "mistakes": "Leaning far backward to pull or letting the band slip off the shoes/feet.",
    "regression": "Lighter Resistance Band",
    "progression": "Single-Arm Seated Band Row",
    "safety": "Keep ankles flexed so the band stays firmly anchored around the middle of your feet."
  },
  {
    "id": "ub_band_lat_pulldown",
    "name": "Resistance Band Kneeling Lat Pulldown",
    "category": "Upper Body",
    "primaryMuscleGroup": "Back",
    "secondaryMuscleGroups": [
      "Biceps",
      "Shoulders"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "Resistance Bands",
    "description": "A vertical pulling exercise using a band overhead or anchored high to train the lats without needing a full pull-up.",
    "instructions": [
      "Kneel tall on a mat holding a resistance band overhead slightly wider than shoulder-width (or anchored to a secure high point).",
      "Brace your abdominal muscles and keep your ribs stacked over your hips.",
      "Pull your elbows down and outward toward your ribs, drawing the band down to upper-chest height.",
      "Squeeze your lats for 1 second, then raise your arms slowly back overhead under tension."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "12–16 reps",
    "suggestedRest": "45 sec",
    "alternatives": [
      "bar_scap_pull",
      "bw_superman_pull",
      "ub_band_seated_row"
    ],
    "pattern": "pull",
    "muscles": "Back, Biceps, Shoulders",
    "equip": "bands",
    "difficulty": 1,
    "repMin": 12,
    "repMax": 16,
    "timed": false,
    "restSec": 45,
    "mistakes": "Pulling the band behind the neck or arching the lower back.",
    "regression": "Prone Superman Lat Pulls",
    "progression": "Heavier Band Lat Pulldown",
    "safety": "Always pull in front of your face/collarbone, never behind the neck."
  },
  {
    "id": "pushup_pike",
    "name": "Pike Push-Ups",
    "category": "Upper Body",
    "primaryMuscleGroup": "Shoulders",
    "secondaryMuscleGroups": [
      "Triceps",
      "Chest"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "No Equipment",
    "description": "An inverted-V bodyweight overhead pressing progression that targets the front and side deltoids.",
    "instructions": [
      "Start in a high plank, then walk your feet inward and hike your hips high into an inverted V.",
      "Bend your elbows to lower the crown of your head slightly forward of your hands, forming a tripod.",
      "Pause lightly just above the floor while keeping your shoulders strong and stable.",
      "Press smoothly back up until your arms are straight and head returns between your biceps."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "6–12 reps",
    "suggestedRest": "75 sec",
    "alternatives": [
      "db_ohp",
      "ub_band_ohp",
      "ub_elevated_pike_pushup"
    ],
    "pattern": "push",
    "muscles": "Shoulders, Triceps, Chest",
    "equip": "bodyweight",
    "difficulty": 2,
    "repMin": 6,
    "repMax": 12,
    "timed": false,
    "restSec": 75,
    "mistakes": "Lowering the head directly between the hands instead of slightly forward.",
    "regression": "Incline Pike Push-Ups",
    "progression": "Elevated Pike Push-Ups",
    "safety": "Control the descent completely to protect your neck and shoulders."
  },
  {
    "id": "ub_elevated_pike_pushup",
    "name": "Elevated Pike Push-Ups",
    "category": "Upper Body",
    "primaryMuscleGroup": "Shoulders",
    "secondaryMuscleGroups": [
      "Triceps",
      "Chest",
      "Abdominal Muscles"
    ],
    "difficultyLevel": "Advanced",
    "equipment": "No Equipment",
    "description": "A steeper feet-elevated pike push-up that increases vertical pressing load on the shoulders without full handstand risk.",
    "instructions": [
      "Place your feet or shins on a sturdy, non-slip low step or bench and walk your hands back until your torso is nearly vertical.",
      "Brace your core firmly and look slightly behind your hands.",
      "Lower the top of your head with strict control slightly ahead of your fingertips.",
      "Press forcefully straight back up to full lockout."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "5–10 reps",
    "suggestedRest": "90 sec",
    "alternatives": [
      "pushup_pike",
      "db_ohp",
      "ub_wall_walk_hold"
    ],
    "pattern": "push",
    "muscles": "Shoulders, Triceps, Chest, Abdominal Muscles",
    "equip": "bodyweight",
    "difficulty": 3,
    "repMin": 5,
    "repMax": 10,
    "timed": false,
    "restSec": 90,
    "mistakes": "Dropping too fast toward the floor or using a high unstable surface.",
    "regression": "Pike Push-Ups",
    "progression": "Slow Tempo Elevated Pike Push-Ups",
    "safety": "Place a folded mat beneath your head and use only a solid, low platform."
  },
  {
    "id": "ub_wall_walk_hold",
    "name": "Controlled Wall Plank Shoulder Walk",
    "category": "Upper Body",
    "primaryMuscleGroup": "Shoulders",
    "secondaryMuscleGroups": [
      "Abdominal Muscles",
      "Triceps",
      "Back"
    ],
    "difficultyLevel": "Advanced",
    "equipment": "No Equipment",
    "description": "A controlled partial wall-climb hold that builds overhead shoulder stability and full-body tension safely.",
    "instructions": [
      "Start in a high plank with the bottoms of your feet resting against a clear, sturdy wall.",
      "Step one foot up the wall followed by the other while walking your hands back one small step at a time to a comfortable 45-degree incline.",
      "Brace your abdominal muscles, push tall through your shoulders, and hold steady for 5 seconds.",
      "Walk your hands forward and step your feet down one at a time with full control."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "4–6 reps (5s hold)",
    "suggestedRest": "75 sec",
    "alternatives": [
      "pushup_pike",
      "ub_elevated_pike_pushup",
      "core_plank"
    ],
    "pattern": "push",
    "muscles": "Shoulders, Abdominal Muscles, Triceps, Back",
    "equip": "bodyweight",
    "difficulty": 3,
    "repMin": 4,
    "repMax": 6,
    "timed": false,
    "restSec": 75,
    "mistakes": "Walking too close to vertical before having shoulder strength or letting the lower back sag.",
    "regression": "Pike Hold on Floor",
    "progression": "Longer 10-Second Incline Wall Holds",
    "safety": "Stop at a controlled 45-degree angle; never kick up recklessly or allow lower-back hyperextension."
  },
  {
    "id": "db_ohp",
    "name": "Standing Dumbbell Overhead Press",
    "category": "Upper Body",
    "primaryMuscleGroup": "Shoulders",
    "secondaryMuscleGroups": [
      "Triceps",
      "Abdominal Muscles"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "Dumbbells",
    "description": "A classic vertical dumbbell press that builds deltoid strength, tricep lockout, and standing core stability.",
    "instructions": [
      "Stand tall with feet hip-width apart and hold dumbbells at shoulder height with palms angled slightly inward.",
      "Squeeze your glutes and tuck your ribs down so your lower back stays neutral.",
      "Press both dumbbells smoothly overhead until biceps align beside your ears.",
      "Lower under control back to shoulder height without leaning backward."
    ],
    "suggestedSets": "3–4 sets",
    "suggestedRepsOrDuration": "8–12 reps",
    "suggestedRest": "75 sec",
    "alternatives": [
      "ub_db_arnold_press",
      "ub_band_ohp",
      "pushup_pike"
    ],
    "pattern": "push",
    "muscles": "Shoulders, Triceps, Abdominal Muscles",
    "equip": "dumbbells",
    "difficulty": 2,
    "repMin": 8,
    "repMax": 12,
    "timed": false,
    "restSec": 75,
    "mistakes": "Hyperextending the lower back or shrugging shoulders up into the ears.",
    "regression": "Seated Dumbbell Overhead Press",
    "progression": "Dumbbell Arnold Press",
    "safety": "Use manageable weights and stop immediately if you feel sharp shoulder pinching."
  },
  {
    "id": "db_lat_raise",
    "name": "Dumbbell Lateral Raises",
    "category": "Upper Body",
    "primaryMuscleGroup": "Shoulders",
    "secondaryMuscleGroups": [
      "Back"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "Dumbbells",
    "description": "A targeted isolation movement for the lateral (side) deltoids that improves shoulder width and stability.",
    "instructions": [
      "Stand tall holding light dumbbells at your sides with a slight, fixed bend in your elbows.",
      "Brace your core and raise both arms out to the sides until they reach shoulder height (palms facing down).",
      "Pause briefly at the top without shrugging your traps.",
      "Lower the dumbbells slowly over 2–3 seconds back to your sides."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "12–16 reps",
    "suggestedRest": "45 sec",
    "alternatives": [
      "ub_db_front_raise",
      "ub_band_pull_apart",
      "db_ohp"
    ],
    "pattern": "push",
    "muscles": "Shoulders, Back",
    "equip": "dumbbells",
    "difficulty": 1,
    "repMin": 12,
    "repMax": 16,
    "timed": false,
    "restSec": 45,
    "mistakes": "Swinging the torso for momentum or raising dumbbells above shoulder height.",
    "regression": "Lighter Dumbbell Lateral Raises",
    "progression": "Pause-Top Lateral Raises",
    "safety": "Use light weight; prioritize strict form over load."
  },
  {
    "id": "db_rear_fly",
    "name": "Dumbbell Rear Delt Flyes",
    "category": "Upper Body",
    "primaryMuscleGroup": "Shoulders",
    "secondaryMuscleGroups": [
      "Back"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "Dumbbells",
    "description": "A bent-over isolation exercise targeting the rear deltoids and upper back to balance pushing volume.",
    "instructions": [
      "Hold light dumbbells, soften your knees, and hinge forward at the hips with a flat back.",
      "Let your arms hang straight down with palms facing each other and a slight elbow bend.",
      "Sweep both arms out wide to shoulder level, squeezing the back of your shoulders.",
      "Lower slowly with full control back to the starting position."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "12–16 reps",
    "suggestedRest": "45 sec",
    "alternatives": [
      "ub_band_face_pull",
      "ub_band_pull_apart",
      "bw_ytw"
    ],
    "pattern": "pull",
    "muscles": "Shoulders, Back",
    "equip": "dumbbells",
    "difficulty": 1,
    "repMin": 12,
    "repMax": 16,
    "timed": false,
    "restSec": 45,
    "mistakes": "Using heavy dumbbells and swinging the torso upward.",
    "regression": "Prone Y-T-W Raises",
    "progression": "Pause Rear Delt Flyes",
    "safety": "Keep your lower back braced and neck neutral looking down at the floor."
  },
  {
    "id": "ub_db_arnold_press",
    "name": "Dumbbell Arnold Press",
    "category": "Upper Body",
    "primaryMuscleGroup": "Shoulders",
    "secondaryMuscleGroups": [
      "Triceps",
      "Chest"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "Dumbbells",
    "description": "A rotational overhead dumbbell press that smoothly engages the front and lateral deltoids through a wide range of motion.",
    "instructions": [
      "Stand or sit tall holding dumbbells in front of your shoulders with palms facing toward you.",
      "Brace your core and smoothly rotate your palms outward as you press the dumbbells overhead.",
      "Finish with arms extended straight up and palms facing forward.",
      "Reverse the rotation as you lower the dumbbells back in front of your shoulders."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "8–12 reps",
    "suggestedRest": "75 sec",
    "alternatives": [
      "db_ohp",
      "ub_band_ohp",
      "pushup_pike"
    ],
    "pattern": "push",
    "muscles": "Shoulders, Triceps, Chest",
    "equip": "dumbbells",
    "difficulty": 2,
    "repMin": 8,
    "repMax": 12,
    "timed": false,
    "restSec": 75,
    "mistakes": "Rushing the rotation or arching the lower back during the press.",
    "regression": "Standing Dumbbell Overhead Press",
    "progression": "Slow Tempo Arnold Press",
    "safety": "Use slightly lighter dumbbells than your standard overhead press."
  },
  {
    "id": "ub_db_front_raise",
    "name": "Dumbbell Front Raises",
    "category": "Upper Body",
    "primaryMuscleGroup": "Shoulders",
    "secondaryMuscleGroups": [
      "Chest",
      "Abdominal Muscles"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "Dumbbells",
    "description": "A controlled isolation exercise focusing on the anterior (front) deltoids.",
    "instructions": [
      "Stand tall holding light dumbbells in front of your thighs with palms facing your body.",
      "Brace your core and lift one or both dumbbells straight ahead to shoulder height with soft elbows.",
      "Pause for 1 second at shoulder level without leaning backward.",
      "Lower slowly over 2–3 seconds back to the front of your thighs."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "10–14 reps",
    "suggestedRest": "45 sec",
    "alternatives": [
      "db_lat_raise",
      "db_ohp",
      "ub_band_ohp"
    ],
    "pattern": "push",
    "muscles": "Shoulders, Chest, Abdominal Muscles",
    "equip": "dumbbells",
    "difficulty": 1,
    "repMin": 10,
    "repMax": 14,
    "timed": false,
    "restSec": 45,
    "mistakes": "Leaning back to swing the weights up or lifting higher than eye level.",
    "regression": "Alternating Light Front Raises",
    "progression": "Pause Front Raises",
    "safety": "Keep weight light and wrists neutral throughout the set."
  },
  {
    "id": "ub_band_face_pull",
    "name": "Resistance Band Face Pulls",
    "category": "Upper Body",
    "primaryMuscleGroup": "Shoulders",
    "secondaryMuscleGroups": [
      "Back"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "Resistance Bands",
    "description": "An essential shoulder-health and rear-delt exercise that strengthens external rotation and upper-back posture.",
    "instructions": [
      "Anchor a resistance band securely at upper-chest height (or hold looped around a sturdy post) and grasp it with both hands, thumbs pointing back.",
      "Step back into a staggered stance with arms straight in front of you.",
      "Pull the band toward your forehead while driving your elbows high and outward, finishing with hands beside your ears.",
      "Hold the squeeze for 1 second, then extend your arms slowly back to the start."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "12–16 reps",
    "suggestedRest": "45 sec",
    "alternatives": [
      "ub_band_pull_apart",
      "db_rear_fly",
      "bw_ytw"
    ],
    "pattern": "pull",
    "muscles": "Shoulders, Back",
    "equip": "bands",
    "difficulty": 1,
    "repMin": 12,
    "repMax": 16,
    "timed": false,
    "restSec": 45,
    "mistakes": "Pulling toward the stomach instead of the face or leaning back for leverage.",
    "regression": "Resistance Band Pull-Aparts",
    "progression": "Pause-Hold Band Face Pulls",
    "safety": "Ensure the anchor point is completely solid before leaning tension into the band."
  },
  {
    "id": "ub_band_pull_apart",
    "name": "Resistance Band Pull-Aparts",
    "category": "Upper Body",
    "primaryMuscleGroup": "Shoulders",
    "secondaryMuscleGroups": [
      "Back"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "Resistance Bands",
    "description": "A simple, zero-anchor band exercise that activates the rear deltoids, rhomboids, and mid-traps.",
    "instructions": [
      "Stand tall holding a resistance band straight out in front of you at chest height with hands shoulder-width apart.",
      "Keep your shoulders relaxed down away from your ears and elbows very slightly bent.",
      "Pull your hands straight apart horizontally until the band lightly touches your chest.",
      "Squeeze your shoulder blades for 1 second, then return smoothly to the starting width."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "15–20 reps",
    "suggestedRest": "45 sec",
    "alternatives": [
      "ub_band_face_pull",
      "db_rear_fly",
      "bw_rev_snow_angel"
    ],
    "pattern": "pull",
    "muscles": "Shoulders, Back",
    "equip": "bands",
    "difficulty": 1,
    "repMin": 15,
    "repMax": 20,
    "timed": false,
    "restSec": 45,
    "mistakes": "Shrugging the shoulders upward or flaring the ribs out as you pull.",
    "regression": "Wider Hand Grip on Band",
    "progression": "Narrower Grip / Heavier Band Pull-Aparts",
    "safety": "Control the return phase so the band does not snap inward."
  },
  {
    "id": "ub_band_ohp",
    "name": "Resistance Band Overhead Press",
    "category": "Upper Body",
    "primaryMuscleGroup": "Shoulders",
    "secondaryMuscleGroups": [
      "Triceps",
      "Abdominal Muscles"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "Resistance Bands",
    "description": "A standing vertical press using band tension that increases smoothly toward lockout.",
    "instructions": [
      "Stand with both feet on the center of a long resistance band and bring the handles or loop to shoulder height.",
      "Brace your abdominal muscles and glutes with elbows slightly forward of your torso.",
      "Press both hands straight overhead until your arms are extended without locking aggressively.",
      "Lower smoothly back to shoulder level under continuous band tension."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "10–14 reps",
    "suggestedRest": "60 sec",
    "alternatives": [
      "db_ohp",
      "pushup_pike",
      "ub_db_arnold_press"
    ],
    "pattern": "push",
    "muscles": "Shoulders, Triceps, Abdominal Muscles",
    "equip": "bands",
    "difficulty": 2,
    "repMin": 10,
    "repMax": 14,
    "timed": false,
    "restSec": 60,
    "mistakes": "Arching the lower back or letting the band slip from beneath your feet.",
    "regression": "Single-Foot Band Overhead Press",
    "progression": "Heavier Band Overhead Press",
    "safety": "Stand squarely on the band with full-foot contact before pressing."
  },
  {
    "id": "bar_chinup",
    "name": "Chin-Ups",
    "category": "Upper Body",
    "primaryMuscleGroup": "Biceps",
    "secondaryMuscleGroups": [
      "Back",
      "Forearms"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "Pull-Up Bar",
    "description": "An underhand vertical pull that strongly loads the biceps alongside the lats and upper back.",
    "instructions": [
      "Grip a secure pull-up bar with palms facing toward you at shoulder-width.",
      "Engage your shoulder blades downward and brace your core cleanly.",
      "Pull your chest upward until your chin clears the bar smoothly.",
      "Lower under strict control all the way to straight arms."
    ],
    "suggestedSets": "3–4 sets",
    "suggestedRepsOrDuration": "5–10 reps",
    "suggestedRest": "90 sec",
    "alternatives": [
      "ub_bar_close_chinup",
      "bar_neg_pullup",
      "db_curl"
    ],
    "pattern": "pull",
    "muscles": "Biceps, Back, Forearms",
    "equip": "pullup",
    "difficulty": 2,
    "repMin": 5,
    "repMax": 10,
    "timed": false,
    "restSec": 90,
    "mistakes": "Swinging the legs for momentum or stopping halfway down.",
    "regression": "Slow Negative Chin-Ups",
    "progression": "Close-Grip Chin-Ups",
    "safety": "Avoid sudden jerking at the bottom hang; verify bar stability first."
  },
  {
    "id": "ub_bar_close_chinup",
    "name": "Close-Grip Chin-Ups",
    "category": "Upper Body",
    "primaryMuscleGroup": "Biceps",
    "secondaryMuscleGroups": [
      "Back",
      "Forearms"
    ],
    "difficultyLevel": "Advanced",
    "equipment": "Pull-Up Bar",
    "description": "A narrow underhand chin-up variation that increases elbow-flexion demand on the biceps.",
    "instructions": [
      "Grip a secure pull-up bar with palms facing you and hands placed 4–6 inches apart.",
      "Start from a controlled active hang with core braced and legs still.",
      "Pull upward keeping elbows tucked in front of your ribs until your chin clears the bar.",
      "Lower slowly over 3 seconds back to full arm extension."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "5–8 reps",
    "suggestedRest": "90 sec",
    "alternatives": [
      "bar_chinup",
      "db_curl",
      "ub_db_conc_curl"
    ],
    "pattern": "pull",
    "muscles": "Biceps, Back, Forearms",
    "equip": "pullup",
    "difficulty": 3,
    "repMin": 5,
    "repMax": 8,
    "timed": false,
    "restSec": 90,
    "mistakes": "Swinging the body or curling the wrists inward awkwardly.",
    "regression": "Chin-Ups",
    "progression": "Pause-Top Close-Grip Chin-Ups",
    "safety": "Widen your grip slightly if you feel wrist or inner-elbow discomfort."
  },
  {
    "id": "db_curl",
    "name": "Dumbbell Bicep Curls",
    "category": "Upper Body",
    "primaryMuscleGroup": "Biceps",
    "secondaryMuscleGroups": [
      "Forearms"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "Dumbbells",
    "description": "The classic standing dumbbell curl for building biceps strength and controlled elbow flexion.",
    "instructions": [
      "Stand tall holding dumbbells at your sides with palms facing forward and elbows lightly tucked to your ribs.",
      "Keep your torso still and curl both dumbbells smoothly toward your shoulders.",
      "Squeeze your biceps for 1 second at the top without letting your elbows swing far forward.",
      "Lower the weights slowly over 2–3 seconds back to straight arms."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "10–14 reps",
    "suggestedRest": "45 sec",
    "alternatives": [
      "db_hammer",
      "ub_band_bicep_curl",
      "ub_db_conc_curl"
    ],
    "pattern": "pull",
    "muscles": "Biceps, Forearms",
    "equip": "dumbbells",
    "difficulty": 1,
    "repMin": 10,
    "repMax": 14,
    "timed": false,
    "restSec": 45,
    "mistakes": "Swinging the hips backward or dropping the weights rapidly.",
    "regression": "Alternating Dumbbell Curls",
    "progression": "Dumbbell Zottman Curls",
    "safety": "Choose a weight you can lift strictly without leaning back."
  },
  {
    "id": "db_hammer",
    "name": "Dumbbell Hammer Curls",
    "category": "Upper Body",
    "primaryMuscleGroup": "Biceps",
    "secondaryMuscleGroups": [
      "Forearms"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "Dumbbells",
    "description": "A neutral-grip curl targeting the brachialis, biceps, and forearm flexors with low wrist stress.",
    "instructions": [
      "Stand tall holding dumbbells at your sides with palms facing each other (thumbs pointing forward).",
      "Keep your elbows pinned close to your torso and wrists completely straight.",
      "Curl the dumbbells smoothly up toward your shoulders.",
      "Lower under steady control back to full arm extension."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "10–14 reps",
    "suggestedRest": "45 sec",
    "alternatives": [
      "db_curl",
      "ub_db_zottman_curl",
      "ub_band_bicep_curl"
    ],
    "pattern": "pull",
    "muscles": "Biceps, Forearms",
    "equip": "dumbbells",
    "difficulty": 1,
    "repMin": 10,
    "repMax": 14,
    "timed": false,
    "restSec": 45,
    "mistakes": "Using body English to heave the dumbbells up or bending the wrists.",
    "regression": "Alternating Hammer Curls",
    "progression": "Slow Tempo Hammer Curls",
    "safety": "Keep wrists neutral and shoulders relaxed down."
  },
  {
    "id": "ub_db_conc_curl",
    "name": "Seated Dumbbell Concentration Curls",
    "category": "Upper Body",
    "primaryMuscleGroup": "Biceps",
    "secondaryMuscleGroups": [
      "Forearms"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "Dumbbells",
    "description": "A strict single-arm seated curl that eliminates torso momentum for focused bicep engagement.",
    "instructions": [
      "Sit on the edge of a sturdy chair or low bench with feet wide and hinge forward slightly.",
      "Rest the back of your working upper arm firmly against the inside of your same-side thigh.",
      "Curl the dumbbell smoothly toward your shoulder with palm facing up, squeezing hard at the top.",
      "Lower slowly to full arm extension before repeating, then switch arms."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "10–12 reps/side",
    "suggestedRest": "45 sec",
    "alternatives": [
      "db_curl",
      "ub_band_bicep_curl",
      "db_hammer"
    ],
    "pattern": "pull",
    "muscles": "Biceps, Forearms",
    "equip": "dumbbells",
    "difficulty": 2,
    "repMin": 10,
    "repMax": 12,
    "timed": false,
    "restSec": 45,
    "mistakes": "Pushing the thigh outward to assist the curl or letting the shoulder drop forward.",
    "regression": "Standing Dumbbell Bicep Curls",
    "progression": "Tempo Pause Concentration Curls",
    "safety": "Keep your spine neutral while seated and avoid overly heavy weights."
  },
  {
    "id": "ub_db_zottman_curl",
    "name": "Dumbbell Zottman Curls",
    "category": "Upper Body",
    "primaryMuscleGroup": "Biceps",
    "secondaryMuscleGroups": [
      "Forearms"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "Dumbbells",
    "description": "A combined curl that lifts with palms up for the biceps and lowers with palms down to strengthen the forearms.",
    "instructions": [
      "Stand tall holding light-to-moderate dumbbells at your sides with palms facing forward.",
      "Curl both dumbbells up smoothly to shoulder height as in a standard bicep curl.",
      "At the top, rotate your wrists so your palms face forward/downward.",
      "Lower the dumbbells slowly over 3 seconds with palms down, then rotate palms back up at the bottom."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "8–12 reps",
    "suggestedRest": "60 sec",
    "alternatives": [
      "db_hammer",
      "db_curl",
      "ub_db_rev_wrist_curl"
    ],
    "pattern": "pull",
    "muscles": "Biceps, Forearms",
    "equip": "dumbbells",
    "difficulty": 2,
    "repMin": 8,
    "repMax": 12,
    "timed": false,
    "restSec": 60,
    "mistakes": "Using weights too heavy to control during the palms-down lowering phase.",
    "regression": "Dumbbell Hammer Curls",
    "progression": "Slow 4-Second Eccentric Zottman Curls",
    "safety": "Select a lighter weight than your normal curl to keep wrists comfortable."
  },
  {
    "id": "ub_band_bicep_curl",
    "name": "Resistance Band Bicep Curls",
    "category": "Upper Body",
    "primaryMuscleGroup": "Biceps",
    "secondaryMuscleGroups": [
      "Forearms"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "Resistance Bands",
    "description": "A joint-friendly standing curl using a resistance band underfoot for peak tension at the top of each rep.",
    "instructions": [
      "Stand squarely on the center of a resistance band with feet hip-width apart and hold the ends with palms facing forward.",
      "Tuck your elbows lightly against your ribs and stand tall.",
      "Curl both hands smoothly toward your shoulders, squeezing your biceps at the top.",
      "Lower slowly against the band’s pull back to straight arms."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "12–16 reps",
    "suggestedRest": "45 sec",
    "alternatives": [
      "db_curl",
      "db_hammer",
      "bar_chinup"
    ],
    "pattern": "pull",
    "muscles": "Biceps, Forearms",
    "equip": "bands",
    "difficulty": 1,
    "repMin": 12,
    "repMax": 16,
    "timed": false,
    "restSec": 45,
    "mistakes": "Letting elbows drift behind the ribs or allowing the band to snap downward.",
    "regression": "Single-Foot Band Bicep Curl",
    "progression": "Wider-Stance Higher-Tension Band Curl",
    "safety": "Ensure the band is anchored securely beneath the arches of both feet."
  },
  {
    "id": "pushup_diamond",
    "name": "Close-Grip / Diamond Push-Ups",
    "category": "Upper Body",
    "primaryMuscleGroup": "Triceps",
    "secondaryMuscleGroups": [
      "Chest",
      "Shoulders",
      "Abdominal Muscles"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "No Equipment",
    "description": "A narrow-hand push-up variation that shifts pressing emphasis heavily onto the triceps.",
    "instructions": [
      "Assume a high plank with hands placed narrower than shoulder-width directly beneath your sternum.",
      "Brace your abdominal muscles and glutes to keep your torso in a straight line.",
      "Lower your chest smoothly toward your hands while keeping your elbows tucked close to your ribs.",
      "Press forcefully back up to full lockout, squeezing your triceps at the top."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "8–12 reps",
    "suggestedRest": "60 sec",
    "alternatives": [
      "floor_tricep_ext",
      "ub_db_squeeze_press",
      "pushup_std"
    ],
    "pattern": "push",
    "muscles": "Triceps, Chest, Shoulders, Abdominal Muscles",
    "equip": "bodyweight",
    "difficulty": 2,
    "repMin": 8,
    "repMax": 12,
    "timed": false,
    "restSec": 60,
    "mistakes": "Flaring elbows wide or placing hands too high near the face.",
    "regression": "Close-Grip Knee Push-Ups",
    "progression": "Decline Close-Grip Push-Ups",
    "safety": "Widen your hands by a couple of inches if you feel wrist or elbow strain."
  },
  {
    "id": "floor_tricep_ext",
    "name": "Bodyweight Floor Tricep Extensions",
    "category": "Upper Body",
    "primaryMuscleGroup": "Triceps",
    "secondaryMuscleGroups": [
      "Abdominal Muscles",
      "Shoulders"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "No Equipment",
    "description": "A bodyweight elbow-extension drill performed from a forearm plank without needing chairs or benches.",
    "instructions": [
      "Set up in a forearm plank (or on your knees for an easier variation) with elbows stacked below shoulders and palms flat.",
      "Brace your core firmly so your hips stay level and do not sway.",
      "Press evenly through both palms to lift your elbows off the floor simultaneously into a high plank.",
      "Lower both forearms back to the mat together under strict control."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "8–14 reps",
    "suggestedRest": "60 sec",
    "alternatives": [
      "pushup_diamond",
      "db_skullcrusher",
      "ub_band_tricep_pushdown"
    ],
    "pattern": "push",
    "muscles": "Triceps, Abdominal Muscles, Shoulders",
    "equip": "bodyweight",
    "difficulty": 2,
    "repMin": 8,
    "repMax": 14,
    "timed": false,
    "restSec": 60,
    "mistakes": "Lifting one elbow before the other or letting the hips rock side to side.",
    "regression": "Kneeling Floor Tricep Extensions",
    "progression": "Close-Grip / Diamond Push-Ups",
    "safety": "Use a mat under your forearms; safer on shoulders than improvised chair dips."
  },
  {
    "id": "db_skullcrusher",
    "name": "Dumbbell Floor Skullcrushers",
    "category": "Upper Body",
    "primaryMuscleGroup": "Triceps",
    "secondaryMuscleGroups": [
      "Forearms"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "Dumbbells",
    "description": "A lying dumbbell elbow extension that isolates the triceps with full upper-arm stability.",
    "instructions": [
      "Lie on your back with knees bent and hold light-to-moderate dumbbells straight above your shoulders, palms facing each other.",
      "Keep your upper arms angled slightly back and completely still.",
      "Bend your elbows slowly to lower the dumbbells beside your ears until they hover cleanly off the floor.",
      "Extend your elbows smoothly back to straight arms while squeezing your triceps."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "10–14 reps",
    "suggestedRest": "60 sec",
    "alternatives": [
      "ub_db_oh_tricep_ext",
      "floor_tricep_ext",
      "ub_band_oh_tricep_ext"
    ],
    "pattern": "push",
    "muscles": "Triceps, Forearms",
    "equip": "dumbbells",
    "difficulty": 2,
    "repMin": 10,
    "repMax": 14,
    "timed": false,
    "restSec": 60,
    "mistakes": "Swinging the upper arms back and forth or using weights that compromise control near the head.",
    "regression": "Bodyweight Floor Tricep Extensions",
    "progression": "Tempo 3-Second Floor Skullcrushers",
    "safety": "Keep strict control near your head and choose a conservative weight."
  },
  {
    "id": "ub_db_oh_tricep_ext",
    "name": "Standing Dumbbell Overhead Tricep Extension",
    "category": "Upper Body",
    "primaryMuscleGroup": "Triceps",
    "secondaryMuscleGroups": [
      "Abdominal Muscles"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "Dumbbells",
    "description": "An overhead dumbbell extension that stretches and strengthens the long head of the triceps.",
    "instructions": [
      "Stand tall with feet hip-width apart and hold one dumbbell vertically overhead with both hands cupped under the top plate.",
      "Tuck your ribs down, brace your core, and keep your elbows pointing forward rather than flaring wide.",
      "Bend your elbows slowly to lower the dumbbell behind your head until you feel a comfortable tricep stretch.",
      "Extend your arms smoothly back overhead to full lockout."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "10–14 reps",
    "suggestedRest": "45 sec",
    "alternatives": [
      "ub_band_oh_tricep_ext",
      "db_skullcrusher",
      "ub_db_tricep_kickback"
    ],
    "pattern": "push",
    "muscles": "Triceps, Abdominal Muscles",
    "equip": "dumbbells",
    "difficulty": 1,
    "repMin": 10,
    "repMax": 14,
    "timed": false,
    "restSec": 45,
    "mistakes": "Arching the lower back or letting the elbows flare far out to the sides.",
    "regression": "Seated Lighter Overhead Extension",
    "progression": "Single-Arm Overhead Tricep Extension",
    "safety": "Hold the dumbbell securely with both hands and avoid bumping the back of your head."
  },
  {
    "id": "ub_db_tricep_kickback",
    "name": "Dumbbell Tricep Kickbacks",
    "category": "Upper Body",
    "primaryMuscleGroup": "Triceps",
    "secondaryMuscleGroups": [
      "Back"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "Dumbbells",
    "description": "A light-weight isolation movement emphasizing peak tricep contraction at full elbow extension.",
    "instructions": [
      "Hold light dumbbells, hinge forward at the hips with a flat back, and pull your elbows up beside your ribs.",
      "Keep your upper arms pinned parallel to the floor throughout the set.",
      "Extend your forearms straight back until your arms are fully straight, squeezing your triceps for 1 second.",
      "Lower the dumbbells smoothly back to a 90-degree elbow bend without swinging."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "12–16 reps",
    "suggestedRest": "45 sec",
    "alternatives": [
      "ub_band_tricep_pushdown",
      "ub_db_oh_tricep_ext",
      "floor_tricep_ext"
    ],
    "pattern": "push",
    "muscles": "Triceps, Back",
    "equip": "dumbbells",
    "difficulty": 1,
    "repMin": 12,
    "repMax": 16,
    "timed": false,
    "restSec": 45,
    "mistakes": "Swinging the upper arms or dropping the elbows downward.",
    "regression": "Single-Arm Supported Kickback",
    "progression": "Pause-Top Dumbbell Kickbacks",
    "safety": "Use light dumbbells so your lower back and shoulders stay completely stable."
  },
  {
    "id": "ub_band_tricep_pushdown",
    "name": "Resistance Band Tricep Pushdowns",
    "category": "Upper Body",
    "primaryMuscleGroup": "Triceps",
    "secondaryMuscleGroups": [
      "Forearms"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "Resistance Bands",
    "description": "A smooth, joint-friendly tricep isolation exercise using a high-anchored resistance band.",
    "instructions": [
      "Loop a resistance band over a sturdy overhead anchor (such as a pull-up bar) and grip both sides at chest height.",
      "Stand tall with elbows tucked tightly against your ribs and knees slightly soft.",
      "Press your hands straight down until your arms are fully extended, squeezing your triceps firmly.",
      "Return slowly to a 90-degree elbow bend while keeping your upper arms motionless."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "12–16 reps",
    "suggestedRest": "45 sec",
    "alternatives": [
      "ub_db_tricep_kickback",
      "floor_tricep_ext",
      "ub_band_oh_tricep_ext"
    ],
    "pattern": "push",
    "muscles": "Triceps, Forearms",
    "equip": "bands",
    "difficulty": 1,
    "repMin": 12,
    "repMax": 16,
    "timed": false,
    "restSec": 45,
    "mistakes": "Leaning body weight over the band or letting elbows drift forward.",
    "regression": "Lighter Resistance Band",
    "progression": "Single-Arm Band Tricep Pushdown",
    "safety": "Confirm the overhead anchor is secure before pulling down."
  },
  {
    "id": "ub_band_oh_tricep_ext",
    "name": "Resistance Band Overhead Tricep Extension",
    "category": "Upper Body",
    "primaryMuscleGroup": "Triceps",
    "secondaryMuscleGroups": [
      "Abdominal Muscles"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "Resistance Bands",
    "description": "A portable overhead band extension that targets the long head of the triceps with progressive resistance.",
    "instructions": [
      "Step on one end of a resistance band with your back foot in a staggered stance and bring the other end behind your head with both hands.",
      "Point your elbows upward and brace your abdominal muscles to keep your ribs stacked.",
      "Extend your hands straight toward the ceiling until your arms are straight.",
      "Lower slowly behind your head under steady control."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "12–16 reps",
    "suggestedRest": "45 sec",
    "alternatives": [
      "ub_db_oh_tricep_ext",
      "db_skullcrusher",
      "ub_band_tricep_pushdown"
    ],
    "pattern": "push",
    "muscles": "Triceps, Abdominal Muscles",
    "equip": "bands",
    "difficulty": 2,
    "repMin": 12,
    "repMax": 16,
    "timed": false,
    "restSec": 45,
    "mistakes": "Arching the lower back or letting the band slip off the back foot.",
    "regression": "Lighter Resistance Band",
    "progression": "Single-Arm Band Overhead Extension",
    "safety": "Keep the band firmly pinned beneath your back heel before raising tension."
  },
  {
    "id": "ub_bar_dead_hang",
    "name": "Pull-Up Bar Dead Hang",
    "category": "Upper Body",
    "primaryMuscleGroup": "Forearms",
    "secondaryMuscleGroups": [
      "Back",
      "Shoulders"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "Pull-Up Bar",
    "description": "A simple static hang from a pull-up bar that builds grip endurance, forearm strength, and shoulder decompression.",
    "instructions": [
      "Grip a securely mounted pull-up bar shoulder-width apart with palms facing away.",
      "Step off cleanly into a controlled hang with arms straight and shoulders slightly engaged (not jammed into ears).",
      "Breathe steadily and keep your body still without swinging.",
      "Step down with control before your grip fails abruptly."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "20–40 sec",
    "suggestedRest": "60 sec",
    "alternatives": [
      "bar_scap_pull",
      "ub_bar_towel_hang",
      "ub_db_wrist_curl"
    ],
    "pattern": "pull",
    "muscles": "Forearms, Back, Shoulders",
    "equip": "pullup",
    "difficulty": 1,
    "repMin": 20,
    "repMax": 40,
    "timed": true,
    "restSec": 60,
    "mistakes": "Swinging legs or letting shoulders collapse completely if it causes discomfort.",
    "regression": "Toe-Assisted Bar Hang",
    "progression": "Towel-Grip Pull-Up Bar Hang",
    "safety": "Verify bar stability and step down smoothly rather than dropping hard."
  },
  {
    "id": "ub_bar_towel_hang",
    "name": "Towel-Grip Pull-Up Bar Hang",
    "category": "Upper Body",
    "primaryMuscleGroup": "Forearms",
    "secondaryMuscleGroups": [
      "Back",
      "Biceps"
    ],
    "difficultyLevel": "Advanced",
    "equipment": "Pull-Up Bar",
    "description": "An advanced crushing-grip variation performed by hanging from one or two sturdy towels draped over a pull-up bar.",
    "instructions": [
      "Drape two sturdy bath towels evenly over a securely mounted pull-up bar.",
      "Grip each towel vertically with both hands at equal height and brace your core.",
      "Lift your feet gently off the floor into a controlled vertical hang, squeezing the towels tightly.",
      "Hold steadily for the target duration and step down safely before grip gives out."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "15–30 sec",
    "suggestedRest": "75 sec",
    "alternatives": [
      "ub_bar_dead_hang",
      "bar_scap_pull",
      "ub_db_wrist_curl"
    ],
    "pattern": "pull",
    "muscles": "Forearms, Back, Biceps",
    "equip": "pullup",
    "difficulty": 3,
    "repMin": 15,
    "repMax": 30,
    "timed": true,
    "restSec": 75,
    "mistakes": "Using thin or frayed towels or letting the body twist uncontrollably.",
    "regression": "Pull-Up Bar Dead Hang",
    "progression": "Longer Towel Hang Holds",
    "safety": "Inspect towels for strength and keep your feet only inches above the floor."
  },
  {
    "id": "ub_db_wrist_curl",
    "name": "Seated Dumbbell Wrist Curls",
    "category": "Upper Body",
    "primaryMuscleGroup": "Forearms",
    "secondaryMuscleGroups": [
      "Biceps"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "Dumbbells",
    "description": "An isolation exercise strengthening the forearm flexors and wrist stability for pulling and ball-sport control.",
    "instructions": [
      "Sit on a sturdy chair holding light dumbbells with palms facing up and forearms resting flat along your thighs.",
      "Let your wrists extend just past your knees so your hands can move freely.",
      "Lower the dumbbells smoothly toward your fingertips by extending your wrists.",
      "Curl your wrists upward smoothly, pause 1 second at the top, and repeat."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "12–16 reps",
    "suggestedRest": "45 sec",
    "alternatives": [
      "ub_db_rev_wrist_curl",
      "ub_bar_dead_hang",
      "db_hammer"
    ],
    "pattern": "pull",
    "muscles": "Forearms, Biceps",
    "equip": "dumbbells",
    "difficulty": 1,
    "repMin": 12,
    "repMax": 16,
    "timed": false,
    "restSec": 45,
    "mistakes": "Lifting the forearms off the thighs or using weights too heavy for clean range of motion.",
    "regression": "Single-Arm Light Wrist Curls",
    "progression": "Slow Tempo Wrist Curls",
    "safety": "Use light dumbbells and stop immediately if you feel wrist-joint pain."
  },
  {
    "id": "ub_db_rev_wrist_curl",
    "name": "Seated Dumbbell Reverse Wrist Curls",
    "category": "Upper Body",
    "primaryMuscleGroup": "Forearms",
    "secondaryMuscleGroups": [
      "Biceps"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "Dumbbells",
    "description": "A forearm extensor movement that balances grip training and helps protect the wrists and elbows.",
    "instructions": [
      "Sit on a sturdy chair holding very light dumbbells with palms facing down and forearms resting on your thighs.",
      "Position your wrists just beyond your knees with arms relaxed.",
      "Lift the backs of your hands smoothly upward by extending your wrists.",
      "Lower the dumbbells slowly back down with full control."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "12–16 reps",
    "suggestedRest": "45 sec",
    "alternatives": [
      "ub_db_wrist_curl",
      "ub_db_zottman_curl",
      "db_hammer"
    ],
    "pattern": "pull",
    "muscles": "Forearms, Biceps",
    "equip": "dumbbells",
    "difficulty": 1,
    "repMin": 12,
    "repMax": 16,
    "timed": false,
    "restSec": 45,
    "mistakes": "Using heavy weights or jerking the forearms upward.",
    "regression": "Unweighted Wrist Extension Drills",
    "progression": "Pause-Top Reverse Wrist Curls",
    "safety": "Forearm extensors are smaller muscles—always start very light."
  },
  {
    "id": "core_deadbug",
    "name": "Dead Bugs",
    "category": "Upper Body",
    "primaryMuscleGroup": "Abdominal Muscles",
    "secondaryMuscleGroups": [
      "Obliques",
      "Hip Muscles"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "No Equipment",
    "description": "A spine-friendly anterior trunk stability exercise teaching you to brace your abs while moving limbs independently.",
    "instructions": [
      "Lie on your back with arms reaching straight toward the ceiling and knees bent 90 degrees directly over your hips.",
      "Press your lower back gently flat against the floor by bracing your abdominal muscles.",
      "Slowly extend your right arm overhead and left leg straight out just above the floor without letting your back arch.",
      "Return smoothly to the starting position and repeat on the opposite side."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "10–16 reps (total)",
    "suggestedRest": "45 sec",
    "alternatives": [
      "ub_bird_dog",
      "core_plank",
      "core_hollow"
    ],
    "pattern": "core",
    "muscles": "Abdominal Muscles, Obliques, Hip Muscles",
    "equip": "bodyweight",
    "difficulty": 1,
    "repMin": 10,
    "repMax": 16,
    "timed": false,
    "restSec": 45,
    "mistakes": "Letting the lower back arch off the mat when the leg extends.",
    "regression": "Heel Taps (Arms Still)",
    "progression": "Hollow Body Hold",
    "safety": "Keep movements slow and stop extending the leg as low if your lower back lifts."
  },
  {
    "id": "core_plank",
    "name": "Forearm Plank Hold",
    "category": "Upper Body",
    "primaryMuscleGroup": "Abdominal Muscles",
    "secondaryMuscleGroups": [
      "Shoulders",
      "Obliques",
      "Glutes"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "No Equipment",
    "description": "An isometric trunk-bracing hold that builds endurance across the abdominal wall, shoulders, and glutes.",
    "instructions": [
      "Place your forearms on a mat with elbows stacked directly beneath your shoulders.",
      "Extend your legs back onto the balls of your feet so your body forms a straight line from head to heels.",
      "Squeeze your glutes, pull your ribs slightly down, and brace your abdominal muscles.",
      "Hold steadily while breathing smoothly through your nose for the target duration."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "30–60 sec",
    "suggestedRest": "45 sec",
    "alternatives": [
      "core_deadbug",
      "core_hollow",
      "core_side_plank"
    ],
    "pattern": "core",
    "muscles": "Abdominal Muscles, Shoulders, Obliques, Glutes",
    "equip": "bodyweight",
    "difficulty": 1,
    "repMin": 30,
    "repMax": 60,
    "timed": true,
    "restSec": 45,
    "mistakes": "Sagging the hips toward the floor or piking the hips high into the air.",
    "regression": "Knee Forearm Plank",
    "progression": "Hollow Body Hold",
    "safety": "End the set cleanly if your lower back begins to sag."
  },
  {
    "id": "core_hollow",
    "name": "Hollow Body Hold",
    "category": "Upper Body",
    "primaryMuscleGroup": "Abdominal Muscles",
    "secondaryMuscleGroups": [
      "Obliques",
      "Hip Muscles"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "No Equipment",
    "description": "A gymnastics-inspired isometric ab hold that builds deep anterior trunk tension and spinal control.",
    "instructions": [
      "Lie flat on your back with legs together and arms extended overhead.",
      "Press your lower back firmly into the floor so there is zero gap beneath your waist.",
      "Lift your shoulder blades and straight legs a few inches off the mat while keeping your ribs tucked down.",
      "Hold this steady dish shape while breathing calmly."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "25–45 sec",
    "suggestedRest": "60 sec",
    "alternatives": [
      "core_deadbug",
      "core_plank",
      "bar_hanging_knee"
    ],
    "pattern": "core",
    "muscles": "Abdominal Muscles, Obliques, Hip Muscles",
    "equip": "bodyweight",
    "difficulty": 2,
    "repMin": 25,
    "repMax": 45,
    "timed": true,
    "restSec": 60,
    "mistakes": "Allowing the lower back to arch off the floor or straining the neck forward.",
    "regression": "Tucked Hollow Hold (Knees Bent)",
    "progression": "Hollow Body Rocks",
    "safety": "Bend one or both knees immediately if your lower back lifts off the mat."
  },
  {
    "id": "bar_hanging_knee",
    "name": "Hanging Knee / Leg Raises",
    "category": "Upper Body",
    "primaryMuscleGroup": "Abdominal Muscles",
    "secondaryMuscleGroups": [
      "Obliques",
      "Forearms",
      "Hip Muscles"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "Pull-Up Bar",
    "description": "A hanging abdominal curl that strengthens the lower abs and pelvic control while challenging grip endurance.",
    "instructions": [
      "Hang cleanly from a securely mounted pull-up bar with shoulders slightly engaged and legs still.",
      "Tuck your pelvis under as you curl your knees smoothly upward toward your chest (or raise straight legs for harder).",
      "Pause briefly at the top without swinging backward.",
      "Lower your legs slowly under complete control back to a straight hang."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "8–14 reps",
    "suggestedRest": "60 sec",
    "alternatives": [
      "core_hollow",
      "core_deadbug",
      "ub_bicycle_crunch"
    ],
    "pattern": "core",
    "muscles": "Abdominal Muscles, Obliques, Forearms, Hip Muscles",
    "equip": "pullup",
    "difficulty": 2,
    "repMin": 8,
    "repMax": 14,
    "timed": false,
    "restSec": 60,
    "mistakes": "Swinging the body for momentum or only lifting legs halfway without curling the pelvis.",
    "regression": "Dead Bugs",
    "progression": "Strict Hanging Straight-Leg Raises",
    "safety": "Verify pull-up bar stability before hanging and control every descent."
  },
  {
    "id": "cond_mtn_climb",
    "name": "Controlled Mountain Climbers",
    "category": "Upper Body",
    "primaryMuscleGroup": "Abdominal Muscles",
    "secondaryMuscleGroups": [
      "Shoulders",
      "Obliques",
      "Hip Muscles"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "No Equipment",
    "description": "A dynamic high-plank drill that challenges abdominal bracing, shoulder stability, and athletic rhythm.",
    "instructions": [
      "Start in a strong high plank with hands directly under shoulders and body in a straight line.",
      "Brace your abdominal muscles and drive one knee briskly toward your chest while keeping your hips low.",
      "Return that foot smoothly to the floor as you drive the opposite knee forward.",
      "Maintain steady breathing and a quiet upper body throughout the interval."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "30–45 sec",
    "suggestedRest": "45 sec",
    "alternatives": [
      "core_plank",
      "core_deadbug",
      "ub_bicycle_crunch"
    ],
    "pattern": "conditioning",
    "muscles": "Abdominal Muscles, Shoulders, Obliques, Hip Muscles",
    "equip": "bodyweight",
    "difficulty": 1,
    "repMin": 30,
    "repMax": 45,
    "timed": true,
    "restSec": 45,
    "mistakes": "Bouncing hips high in the air or letting shoulders drift behind the wrists.",
    "regression": "Slow Cross-Body Mountain Climbers",
    "progression": "Fast Athletic Mountain Climbers",
    "safety": "Keep wrists stacked directly under shoulders and stop if lower back sags."
  },
  {
    "id": "ub_bird_dog",
    "name": "Quadruped Bird-Dogs",
    "category": "Upper Body",
    "primaryMuscleGroup": "Abdominal Muscles",
    "secondaryMuscleGroups": [
      "Back",
      "Glutes",
      "Shoulders"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "No Equipment",
    "description": "A gentle anti-rotation trunk stability drill that coordinates the abs, glutes, and spinal stabilizers.",
    "instructions": [
      "Start on hands and knees on a mat with wrists under shoulders and knees under hips.",
      "Brace your abdominal muscles so your back stays completely flat.",
      "Slowly extend your right arm straight forward and left leg straight back until both are parallel to the floor.",
      "Hold for 2 seconds without letting your hips tilt, return smoothly, and alternate sides."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "10–14 reps (total)",
    "suggestedRest": "45 sec",
    "alternatives": [
      "core_deadbug",
      "core_plank",
      "core_side_plank"
    ],
    "pattern": "core",
    "muscles": "Abdominal Muscles, Back, Glutes, Shoulders",
    "equip": "bodyweight",
    "difficulty": 1,
    "repMin": 10,
    "repMax": 14,
    "timed": false,
    "restSec": 45,
    "mistakes": "Kicking the leg too high and arching the lower back or rotating the pelvis.",
    "regression": "Single-Limb Reach Bird-Dogs",
    "progression": "Pause-Hold Bird-Dogs",
    "safety": "Keep your gaze down at the mat to maintain a neutral neck."
  },
  {
    "id": "core_side_plank",
    "name": "Side Plank Hold",
    "category": "Upper Body",
    "primaryMuscleGroup": "Obliques",
    "secondaryMuscleGroups": [
      "Abdominal Muscles",
      "Shoulders",
      "Hip Muscles"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "No Equipment",
    "description": "A lateral trunk-stability hold that strengthens the obliques and side hip stabilizers without spinal flexion.",
    "instructions": [
      "Lie on one side with your forearm flat and elbow stacked directly beneath your shoulder.",
      "Stack your feet (or bend your bottom knee for an easier version) and lift your hips into a straight line.",
      "Brace your obliques and keep your chest facing forward rather than rolling down.",
      "Hold steadily for the target time, then repeat evenly on the opposite side."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "25–45 sec/side",
    "suggestedRest": "45 sec",
    "alternatives": [
      "db_suitcase_march",
      "ub_band_pallof_press",
      "core_plank"
    ],
    "pattern": "core",
    "muscles": "Obliques, Abdominal Muscles, Shoulders, Hip Muscles",
    "equip": "bodyweight",
    "difficulty": 1,
    "repMin": 25,
    "repMax": 45,
    "timed": true,
    "restSec": 45,
    "mistakes": "Letting the hips sink toward the floor or shrugging the supporting shoulder.",
    "regression": "Kneeling Side Plank",
    "progression": "Side Plank with Top Leg Lift",
    "safety": "Pack your supporting shoulder down away from your ear."
  },
  {
    "id": "db_suitcase_march",
    "name": "Dumbbell Suitcase March",
    "category": "Upper Body",
    "primaryMuscleGroup": "Obliques",
    "secondaryMuscleGroups": [
      "Abdominal Muscles",
      "Forearms",
      "Hip Muscles"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "Dumbbells",
    "description": "An upright anti-lateral-flexion exercise that trains the obliques and grip by resisting an uneven side load.",
    "instructions": [
      "Hold one moderate dumbbell at your side like a suitcase and stand completely tall.",
      "Brace your obliques and stack your ribs directly over your pelvis without leaning away from the weight.",
      "Slowly march one knee up to hip height, pause briefly, and place it down with control.",
      "Alternate legs smoothly for the target reps, then switch the dumbbell to your other hand."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "16–24 steps/side",
    "suggestedRest": "45 sec",
    "alternatives": [
      "core_side_plank",
      "ub_band_pallof_press",
      "core_plank"
    ],
    "pattern": "core",
    "muscles": "Obliques, Abdominal Muscles, Forearms, Hip Muscles",
    "equip": "dumbbells",
    "difficulty": 1,
    "repMin": 16,
    "repMax": 24,
    "timed": false,
    "restSec": 45,
    "mistakes": "Leaning toward or away from the dumbbell or rushing the marches.",
    "regression": "Side Plank Hold",
    "progression": "Heavier Suitcase Carry / March",
    "safety": "Keep your torso completely vertical and eyes forward."
  },
  {
    "id": "ub_band_pallof_press",
    "name": "Resistance Band Pallof Press",
    "category": "Upper Body",
    "primaryMuscleGroup": "Obliques",
    "secondaryMuscleGroups": [
      "Abdominal Muscles",
      "Shoulders"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "Resistance Bands",
    "description": "A standing anti-rotation exercise that teaches your obliques to resist twisting forces safely.",
    "instructions": [
      "Anchor a resistance band at chest height to your side and grip the free end with both hands at the center of your chest.",
      "Step sideways until the band has moderate tension, stand with knees soft, and brace your core.",
      "Press your hands straight out in front of your chest, resisting the band’s pull to twist your torso.",
      "Hold for 2 seconds with straight arms, return smoothly to your chest, and repeat both sides evenly."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "10–12 reps/side",
    "suggestedRest": "45 sec",
    "alternatives": [
      "core_side_plank",
      "db_suitcase_march",
      "core_deadbug"
    ],
    "pattern": "core",
    "muscles": "Obliques, Abdominal Muscles, Shoulders",
    "equip": "bands",
    "difficulty": 2,
    "repMin": 10,
    "repMax": 12,
    "timed": false,
    "restSec": 45,
    "mistakes": "Letting the hands drift toward the anchor point or twisting the hips.",
    "regression": "Closer-to-Anchor Light Pallof Press",
    "progression": "Half-Kneeling Band Pallof Press",
    "safety": "Ensure your side anchor point is solid before stepping out into tension."
  },
  {
    "id": "ub_bicycle_crunch",
    "name": "Slow Controlled Bicycle Crunches",
    "category": "Upper Body",
    "primaryMuscleGroup": "Obliques",
    "secondaryMuscleGroups": [
      "Abdominal Muscles",
      "Hip Muscles"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "No Equipment",
    "description": "A slow-tempo rotational abdominal exercise emphasizing controlled rib-to-hip rotation rather than fast jerking.",
    "instructions": [
      "Lie on your back with fingertips resting lightly behind your ears (never pulling your neck) and knees bent at 90 degrees.",
      "Press your lower back into the mat and lift your shoulder blades gently off the floor.",
      "Slowly extend your right leg while rotating your right shoulder toward your left knee, pausing 1 second.",
      "Switch sides smoothly with steady breathing and zero neck yanking."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "12–16 reps (total)",
    "suggestedRest": "45 sec",
    "alternatives": [
      "core_deadbug",
      "core_side_plank",
      "core_hollow"
    ],
    "pattern": "core",
    "muscles": "Obliques, Abdominal Muscles, Hip Muscles",
    "equip": "bodyweight",
    "difficulty": 1,
    "repMin": 12,
    "repMax": 16,
    "timed": false,
    "restSec": 45,
    "mistakes": "Pulling on the neck with your hands or pedaling the legs frantically.",
    "regression": "Dead Bugs",
    "progression": "Tempo 2-Second Pause Bicycle Crunches",
    "safety": "Keep elbows wide and rotate from the rib cage, not the neck."
  },
  {
    "id": "bw_squat",
    "name": "Bodyweight Squats",
    "category": "Lower Body",
    "primaryMuscleGroup": "Quadriceps",
    "secondaryMuscleGroups": [
      "Glutes",
      "Hamstrings",
      "Hip Muscles"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "No Equipment",
    "description": "The foundational lower-body squat pattern for building quad strength, hip mobility, and knee control.",
    "instructions": [
      "Stand with feet roughly shoulder-width apart and toes turned slightly outward.",
      "Brace your core, keep your chest proud, and sit your hips back and down as if lowering onto a low bench.",
      "Descend until your thighs are at least parallel to the floor while keeping heels flat and knees tracking over toes.",
      "Drive evenly through your mid-foot and heels to stand tall."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "12–20 reps",
    "suggestedRest": "60 sec",
    "alternatives": [
      "lb_tempo_squat",
      "db_goblet",
      "lb_band_squat"
    ],
    "pattern": "squat",
    "muscles": "Quadriceps, Glutes, Hamstrings, Hip Muscles",
    "equip": "bodyweight",
    "difficulty": 1,
    "repMin": 12,
    "repMax": 20,
    "timed": false,
    "restSec": 60,
    "mistakes": "Letting knees cave inward or allowing heels to lift off the floor.",
    "regression": "Box/Chair Touch Squats",
    "progression": "Tempo Pause Bodyweight Squats",
    "safety": "Keep knees aligned with your toes throughout every rep."
  },
  {
    "id": "bw_rev_lunge",
    "name": "Reverse Lunges",
    "category": "Lower Body",
    "primaryMuscleGroup": "Quadriceps",
    "secondaryMuscleGroups": [
      "Glutes",
      "Hamstrings",
      "Hip Muscles"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "No Equipment",
    "description": "A knee-friendly unilateral lunge variation that builds single-leg strength, balance, and deceleration control.",
    "instructions": [
      "Stand tall with feet hip-width apart and hands on hips or out for balance.",
      "Step one foot smoothly backward and lower your back knee gently toward the floor.",
      "Keep your front shin near vertical and torso tall with front foot planted flat.",
      "Drive firmly through your front foot to return to standing and alternate legs."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "10–14 reps/side",
    "suggestedRest": "60 sec",
    "alternatives": [
      "lb_split_squat",
      "lb_walking_lunge",
      "lb_db_rev_lunge"
    ],
    "pattern": "squat",
    "muscles": "Quadriceps, Glutes, Hamstrings, Hip Muscles",
    "equip": "bodyweight",
    "difficulty": 1,
    "repMin": 10,
    "repMax": 14,
    "timed": false,
    "restSec": 60,
    "mistakes": "Stepping on a narrow tightrope line or slamming the back knee into the floor.",
    "regression": "Static Bodyweight Split Squats",
    "progression": "Bulgarian Split Squats",
    "safety": "Generally gentler on knees than forward lunges; use a mat for back-knee comfort."
  },
  {
    "id": "bw_bulgarian",
    "name": "Bulgarian Split Squats",
    "category": "Lower Body",
    "primaryMuscleGroup": "Quadriceps",
    "secondaryMuscleGroups": [
      "Glutes",
      "Hamstrings",
      "Hip Muscles"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "No Equipment",
    "description": "A rear-foot-elevated single-leg squat that builds serious quad and glute strength using only bodyweight.",
    "instructions": [
      "Stand about two feet in front of a sturdy low step or bench and rest the top of your back foot on it.",
      "Square your hips forward, brace your core, and keep your front foot flat.",
      "Lower straight down under control until your front thigh reaches parallel.",
      "Drive smoothly up through your front foot to stand tall, completing all reps before switching sides."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "8–12 reps/side",
    "suggestedRest": "75 sec",
    "alternatives": [
      "lb_split_squat",
      "db_split_squat",
      "lb_db_bulgarian"
    ],
    "pattern": "squat",
    "muscles": "Quadriceps, Glutes, Hamstrings, Hip Muscles",
    "equip": "bodyweight",
    "difficulty": 2,
    "repMin": 8,
    "repMax": 12,
    "timed": false,
    "restSec": 75,
    "mistakes": "Standing too close to the platform or overarching the lower back.",
    "regression": "Static Bodyweight Split Squats",
    "progression": "Dumbbell Bulgarian Split Squats",
    "safety": "Use only a solid, non-slip low surface; do Floor Split Squats if none is available."
  },
  {
    "id": "bw_shrimp_squat",
    "name": "Assisted Pistol / Shrimp Squats",
    "category": "Lower Body",
    "primaryMuscleGroup": "Quadriceps",
    "secondaryMuscleGroups": [
      "Glutes",
      "Hip Muscles",
      "Calves"
    ],
    "difficultyLevel": "Advanced",
    "equipment": "No Equipment",
    "description": "A challenging single-leg squat progression using light wall or fingertip support to build unilateral strength safely.",
    "instructions": [
      "Stand near a solid wall or doorframe for light fingertip balance and lift one leg slightly forward or tucked behind.",
      "Sit your hips back and bend your standing knee smoothly, keeping your heel planted flat.",
      "Lower to a controlled, pain-free depth while keeping your knee tracking cleanly over your toes.",
      "Drive powerfully back up through your standing foot without collapsing inward."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "6–10 reps/side",
    "suggestedRest": "75 sec",
    "alternatives": [
      "lb_skater_squat",
      "bw_bulgarian",
      "lb_db_bulgarian"
    ],
    "pattern": "squat",
    "muscles": "Quadriceps, Glutes, Hip Muscles, Calves",
    "equip": "bodyweight",
    "difficulty": 3,
    "repMin": 6,
    "repMax": 10,
    "timed": false,
    "restSec": 75,
    "mistakes": "Collapsing the standing knee inward or letting the heel pop off the floor.",
    "regression": "Bulgarian Split Squats",
    "progression": "Unassisted Pistol Squats",
    "safety": "Prioritize knee alignment and pain-free depth over going all the way down."
  },
  {
    "id": "db_goblet",
    "name": "Dumbbell Goblet Squats",
    "category": "Lower Body",
    "primaryMuscleGroup": "Quadriceps",
    "secondaryMuscleGroups": [
      "Glutes",
      "Hamstrings"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "Dumbbells",
    "description": "A front-loaded squat holding a single dumbbell at chest height that naturally promotes an upright torso.",
    "instructions": [
      "Hold one dumbbell vertically against your upper chest by cupping the top end with both hands, elbows tucked down.",
      "Set your feet shoulder-width apart with toes slightly out and brace your core.",
      "Squat smoothly down between your knees until thighs are parallel or slightly below.",
      "Drive through your full feet to stand tall without letting your chest collapse."
    ],
    "suggestedSets": "3–4 sets",
    "suggestedRepsOrDuration": "10–14 reps",
    "suggestedRest": "60 sec",
    "alternatives": [
      "bw_squat",
      "lb_db_front_squat",
      "lb_db_sumo_squat"
    ],
    "pattern": "squat",
    "muscles": "Quadriceps, Glutes, Hamstrings",
    "equip": "dumbbells",
    "difficulty": 1,
    "repMin": 10,
    "repMax": 14,
    "timed": false,
    "restSec": 60,
    "mistakes": "Letting the dumbbell drift away from the chest or rounding the upper back.",
    "regression": "Bodyweight Squats",
    "progression": "Dumbbell Front-Racked Squats",
    "safety": "Keep the weight tight to your chest to protect your lower back."
  },
  {
    "id": "db_split_squat",
    "name": "Dumbbell Split Squats",
    "category": "Lower Body",
    "primaryMuscleGroup": "Quadriceps",
    "secondaryMuscleGroups": [
      "Glutes",
      "Hamstrings",
      "Hip Muscles"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "Dumbbells",
    "description": "A stationary weighted lunge stance that builds balanced quad and glute strength with simple footwork.",
    "instructions": [
      "Hold a dumbbell in each hand at your sides and step into a long, hip-width staggered stance.",
      "Keep your torso tall and weight centered slightly more over your front leg.",
      "Lower your back knee gently toward the floor under control.",
      "Press evenly through your front foot to stand back up, completing all reps per side."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "8–12 reps/side",
    "suggestedRest": "75 sec",
    "alternatives": [
      "lb_db_rev_lunge",
      "bw_bulgarian",
      "lb_split_squat"
    ],
    "pattern": "squat",
    "muscles": "Quadriceps, Glutes, Hamstrings, Hip Muscles",
    "equip": "dumbbells",
    "difficulty": 2,
    "repMin": 8,
    "repMax": 12,
    "timed": false,
    "restSec": 75,
    "mistakes": "Leaning excessively forward or allowing the front knee to wobble inward.",
    "regression": "Static Bodyweight Split Squats",
    "progression": "Dumbbell Bulgarian Split Squats",
    "safety": "Place a mat under your back knee and choose manageable dumbbell weights."
  },
  {
    "id": "cond_jump_squat",
    "name": "Soft-Landing Jump Squats",
    "category": "Lower Body",
    "primaryMuscleGroup": "Quadriceps",
    "secondaryMuscleGroups": [
      "Glutes",
      "Calves"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "No Equipment",
    "description": "A controlled athletic power exercise emphasizing explosive leg drive and quiet, joint-safe landings.",
    "instructions": [
      "Stand with feet shoulder-width apart and dip smoothly into a quarter-to-half squat.",
      "Swing your arms and explode straight upward, extending hips, knees, and ankles cleanly.",
      "Land quietly through the mid-foot and immediately absorb impact by bending smoothly into a soft squat.",
      "Reset your balance for 1 second before initiating the next jump."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "8–12 reps",
    "suggestedRest": "60 sec",
    "alternatives": [
      "bw_squat",
      "lb_tempo_squat",
      "cond_burpee"
    ],
    "pattern": "conditioning",
    "muscles": "Quadriceps, Glutes, Calves",
    "equip": "bodyweight",
    "difficulty": 2,
    "repMin": 8,
    "repMax": 12,
    "timed": false,
    "restSec": 60,
    "mistakes": "Landing stiff-legged with loud impact or letting knees knock inward.",
    "regression": "Fast Bodyweight Squats",
    "progression": "Pause-Bottom Jump Squats",
    "safety": "Skip jumping and perform Fast Bodyweight Squats if you have knee or ankle pain."
  },
  {
    "id": "cond_burpee",
    "name": "Step-Back or Athletic Burpees",
    "category": "Lower Body",
    "primaryMuscleGroup": "Quadriceps",
    "secondaryMuscleGroups": [
      "Glutes",
      "Calves",
      "Chest"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "No Equipment",
    "description": "A dynamic squat-to-plank athletic drill driven primarily by repeated squat mechanics and lower-body spring.",
    "instructions": [
      "Stand tall, bend your knees into a controlled squat, and plant both hands flat on the floor ahead of your feet.",
      "Step (or hop lightly) both feet back into a crisp, straight-line high plank without sagging your hips.",
      "Step (or hop) your feet back outside your hands into a low squat stance with heels down.",
      "Drive through your legs to stand tall or finish with a soft vertical hop."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "8–12 reps",
    "suggestedRest": "60 sec",
    "alternatives": [
      "cond_jump_squat",
      "bw_squat",
      "lb_walking_lunge"
    ],
    "pattern": "conditioning",
    "muscles": "Quadriceps, Glutes, Calves, Chest",
    "equip": "bodyweight",
    "difficulty": 2,
    "repMin": 8,
    "repMax": 12,
    "timed": false,
    "restSec": 60,
    "mistakes": "Collapsing the hips into the floor during the plank phase or landing on stiff knees.",
    "regression": "No-Jump Step-Back Burpees",
    "progression": "Burpee with Controlled Push-Up",
    "safety": "Step back instead of jumping back whenever fatigued to protect your lower back."
  },
  {
    "id": "lb_wall_sit",
    "name": "Isometric Wall Sit",
    "category": "Lower Body",
    "primaryMuscleGroup": "Quadriceps",
    "secondaryMuscleGroups": [
      "Glutes",
      "Calves"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "No Equipment",
    "description": "A static wall-supported squat hold that builds quad endurance and knee-tendon resilience with zero impact.",
    "instructions": [
      "Stand with your back flat against a sturdy wall and walk your feet forward roughly two feet, hip-width apart.",
      "Slide slowly down the wall until your knees are bent close to 90 degrees (or slightly higher for beginners).",
      "Keep your shins vertical, heels planted flat, and hands off your thighs.",
      "Hold steadily while breathing calmly for the target duration, then push back up cleanly."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "30–60 sec",
    "suggestedRest": "60 sec",
    "alternatives": [
      "bw_squat",
      "lb_tempo_squat",
      "lb_band_squat"
    ],
    "pattern": "squat",
    "muscles": "Quadriceps, Glutes, Calves",
    "equip": "bodyweight",
    "difficulty": 1,
    "repMin": 30,
    "repMax": 60,
    "timed": true,
    "restSec": 60,
    "mistakes": "Resting hands on knees for support or letting knees slide far past toes.",
    "regression": "Higher-Angle Wall Sit (60°)",
    "progression": "Single-Leg Alternating March Wall Sit",
    "safety": "Slide slightly higher up the wall if you feel front-knee pressure."
  },
  {
    "id": "lb_split_squat",
    "name": "Static Bodyweight Split Squats",
    "category": "Lower Body",
    "primaryMuscleGroup": "Quadriceps",
    "secondaryMuscleGroups": [
      "Glutes",
      "Hip Muscles"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "No Equipment",
    "description": "A stationary in-place split squat that teaches single-leg balance and alignment before dynamic lunges.",
    "instructions": [
      "Take a comfortable hip-width staggered stance with your front foot flat and back heel lifted.",
      "Keep your chest tall and brace your core.",
      "Lower straight down until your back knee hovers gently above the floor and both knees bend near 90 degrees.",
      "Drive up through your front foot without shifting feet, then switch sides after the set."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "10–14 reps/side",
    "suggestedRest": "45 sec",
    "alternatives": [
      "bw_rev_lunge",
      "bw_bulgarian",
      "db_split_squat"
    ],
    "pattern": "squat",
    "muscles": "Quadriceps, Glutes, Hip Muscles",
    "equip": "bodyweight",
    "difficulty": 1,
    "repMin": 10,
    "repMax": 14,
    "timed": false,
    "restSec": 45,
    "mistakes": "Leaning far forward over the front toe or letting the front heel lift.",
    "regression": "Wall-Supported Split Squats",
    "progression": "Bulgarian Split Squats",
    "safety": "Use a mat under the back knee and hold a wall lightly if learning balance."
  },
  {
    "id": "lb_walking_lunge",
    "name": "Bodyweight Walking Lunges",
    "category": "Lower Body",
    "primaryMuscleGroup": "Quadriceps",
    "secondaryMuscleGroups": [
      "Glutes",
      "Hamstrings",
      "Hip Muscles"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "No Equipment",
    "description": "A continuous forward-stepping lunge that builds athletic leg stamina, hip control, and stride stability.",
    "instructions": [
      "Stand tall in a clear hallway or open space with feet hip-width apart.",
      "Step forward with your right foot into a controlled lunge, lowering your left knee gently toward the floor.",
      "Keep your torso upright and front knee aligned over your mid-foot.",
      "Push firmly through your front foot to step directly into the next lunge on the opposite leg."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "16–24 steps (total)",
    "suggestedRest": "60 sec",
    "alternatives": [
      "bw_rev_lunge",
      "lb_split_squat",
      "lb_db_rev_lunge"
    ],
    "pattern": "squat",
    "muscles": "Quadriceps, Glutes, Hamstrings, Hip Muscles",
    "equip": "bodyweight",
    "difficulty": 2,
    "repMin": 16,
    "repMax": 24,
    "timed": false,
    "restSec": 60,
    "mistakes": "Overstriding, slamming the back knee, or letting the torso collapse forward.",
    "regression": "Reverse Lunges",
    "progression": "Dumbbell Reverse Lunges",
    "safety": "Switch to Reverse Lunges if forward stepping irritates your knees."
  },
  {
    "id": "lb_tempo_squat",
    "name": "Tempo Pause Bodyweight Squats",
    "category": "Lower Body",
    "primaryMuscleGroup": "Quadriceps",
    "secondaryMuscleGroups": [
      "Glutes",
      "Hamstrings"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "No Equipment",
    "description": "A slow-lowering squat with a bottom pause that maximizes muscle tension without adding external load.",
    "instructions": [
      "Set up in a shoulder-width squat stance with toes angled slightly out.",
      "Lower yourself slowly over a strict 3-second count until thighs reach parallel.",
      "Hold completely still at the bottom for 2 full seconds while keeping your thighs and core active.",
      "Stand up smoothly and repeat without bouncing out of the bottom."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "10–15 reps",
    "suggestedRest": "60 sec",
    "alternatives": [
      "bw_squat",
      "db_goblet",
      "lb_wall_sit"
    ],
    "pattern": "squat",
    "muscles": "Quadriceps, Glutes, Hamstrings",
    "equip": "bodyweight",
    "difficulty": 2,
    "repMin": 10,
    "repMax": 15,
    "timed": false,
    "restSec": 60,
    "mistakes": "Relaxing passively at the bottom or rushing the 3-second descent.",
    "regression": "Bodyweight Squats",
    "progression": "Dumbbell Goblet Squats",
    "safety": "Keep heels grounded and knees tracking cleanly over your toes."
  },
  {
    "id": "lb_skater_squat",
    "name": "Assisted Skater Squats",
    "category": "Lower Body",
    "primaryMuscleGroup": "Quadriceps",
    "secondaryMuscleGroups": [
      "Glutes",
      "Hip Muscles"
    ],
    "difficultyLevel": "Advanced",
    "equipment": "No Equipment",
    "description": "A knee-friendly single-leg squat progression where the rear shin taps a soft pad behind you.",
    "instructions": [
      "Place a folded mat or cushion behind your feet and balance on one leg near a wall for optional light support.",
      "Bend your standing knee and hinge slightly forward, reaching your arms out in front for counterbalance.",
      "Lower under strict control until your back knee gently kisses the cushion behind you.",
      "Drive straight back up through your standing foot without pushing off the back foot."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "6–10 reps/side",
    "suggestedRest": "75 sec",
    "alternatives": [
      "bw_shrimp_squat",
      "bw_bulgarian",
      "lb_db_bulgarian"
    ],
    "pattern": "squat",
    "muscles": "Quadriceps, Glutes, Hip Muscles",
    "equip": "bodyweight",
    "difficulty": 3,
    "repMin": 6,
    "repMax": 10,
    "timed": false,
    "restSec": 75,
    "mistakes": "Dropping hard onto the cushion or kicking off the rear toes to stand up.",
    "regression": "Bulgarian Split Squats",
    "progression": "Unassisted Skater Squats",
    "safety": "Stack two cushions at first to shorten the depth until control is solid."
  },
  {
    "id": "lb_sissy_squat_assisted",
    "name": "Wall-Assisted Sissy Squat",
    "category": "Lower Body",
    "primaryMuscleGroup": "Quadriceps",
    "secondaryMuscleGroups": [
      "Calves",
      "Hip Muscles"
    ],
    "difficultyLevel": "Advanced",
    "equipment": "No Equipment",
    "description": "A controlled quad-isolation movement emphasizing deep knee flexion while holding a solid support.",
    "instructions": [
      "Stand sideways beside a sturdy wall or doorframe, resting one hand firmly on it for balance.",
      "Rise slightly onto the balls of your feet, squeeze your glutes, and keep a straight line from shoulders to knees.",
      "Lean your torso slightly back as you bend your knees forward smoothly to a comfortable, pain-free depth.",
      "Drive through your quads to return smoothly to standing."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "8–12 reps",
    "suggestedRest": "60 sec",
    "alternatives": [
      "lb_wall_sit",
      "lb_tempo_squat",
      "db_goblet"
    ],
    "pattern": "squat",
    "muscles": "Quadriceps, Calves, Hip Muscles",
    "equip": "bodyweight",
    "difficulty": 3,
    "repMin": 8,
    "repMax": 12,
    "timed": false,
    "restSec": 60,
    "mistakes": "Bending at the hips instead of keeping thighs and torso aligned, or forcing depth through knee pain.",
    "regression": "Isometric Wall Sit",
    "progression": "Deeper Controlled Sissy Squat",
    "safety": "Start with a shallow range of motion and stop immediately if you feel sharp knee pain."
  },
  {
    "id": "lb_db_front_squat",
    "name": "Dumbbell Front-Racked Squats",
    "category": "Lower Body",
    "primaryMuscleGroup": "Quadriceps",
    "secondaryMuscleGroups": [
      "Glutes",
      "Hamstrings"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "Dumbbells",
    "description": "A bilateral two-dumbbell squat held at shoulder height that increases lower-body load while keeping the spine upright.",
    "instructions": [
      "Rest one end of each dumbbell lightly on your front shoulders with elbows pointed forward and core braced.",
      "Stand with feet shoulder-width apart and toes turned slightly out.",
      "Sit your hips back and down until thighs reach parallel while keeping elbows lifted.",
      "Drive strongly through your feet back to standing."
    ],
    "suggestedSets": "3–4 sets",
    "suggestedRepsOrDuration": "8–12 reps",
    "suggestedRest": "75 sec",
    "alternatives": [
      "db_goblet",
      "lb_db_sumo_squat",
      "lb_band_squat"
    ],
    "pattern": "squat",
    "muscles": "Quadriceps, Glutes, Hamstrings",
    "equip": "dumbbells",
    "difficulty": 2,
    "repMin": 8,
    "repMax": 12,
    "timed": false,
    "restSec": 75,
    "mistakes": "Letting elbows drop downward, which pulls the torso forward.",
    "regression": "Dumbbell Goblet Squats",
    "progression": "Tempo Pause Dumbbell Front Squats",
    "safety": "Use manageable weights that allow a tall, controlled torso."
  },
  {
    "id": "lb_db_rev_lunge",
    "name": "Dumbbell Reverse Lunges",
    "category": "Lower Body",
    "primaryMuscleGroup": "Quadriceps",
    "secondaryMuscleGroups": [
      "Glutes",
      "Hamstrings",
      "Hip Muscles"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "Dumbbells",
    "description": "A weighted reverse lunge holding dumbbells at your sides to build unilateral quad, glute, and grip strength.",
    "instructions": [
      "Stand tall holding a dumbbell in each hand at your sides with shoulders packed down.",
      "Step one foot smoothly backward and lower your back knee gently toward the floor.",
      "Keep your front shin vertical and torso tall without swinging the dumbbells.",
      "Drive through your front heel to stand back up and alternate legs."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "8–12 reps/side",
    "suggestedRest": "75 sec",
    "alternatives": [
      "db_split_squat",
      "bw_rev_lunge",
      "lb_db_bulgarian"
    ],
    "pattern": "squat",
    "muscles": "Quadriceps, Glutes, Hamstrings, Hip Muscles",
    "equip": "dumbbells",
    "difficulty": 2,
    "repMin": 8,
    "repMax": 12,
    "timed": false,
    "restSec": 75,
    "mistakes": "Swinging the dumbbells for momentum or stepping too narrow.",
    "regression": "Reverse Lunges",
    "progression": "Dumbbell Bulgarian Split Squats",
    "safety": "Control every step back and use a mat under your back knee."
  },
  {
    "id": "lb_db_bulgarian",
    "name": "Dumbbell Bulgarian Split Squats",
    "category": "Lower Body",
    "primaryMuscleGroup": "Quadriceps",
    "secondaryMuscleGroups": [
      "Glutes",
      "Hamstrings",
      "Hip Muscles"
    ],
    "difficultyLevel": "Advanced",
    "equipment": "Dumbbells",
    "description": "A weighted rear-foot-elevated split squat offering high single-leg strength stimulus without heavy spinal compression.",
    "instructions": [
      "Hold dumbbells at your sides and rest the top of your back foot on a sturdy, low non-slip platform.",
      "Brace your core, keep your chest proud, and ensure your front foot is planted far enough forward.",
      "Lower straight down smoothly until your front thigh is parallel to the floor.",
      "Drive forcefully through your front foot back to the top, completing all reps per side."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "8–10 reps/side",
    "suggestedRest": "90 sec",
    "alternatives": [
      "bw_bulgarian",
      "db_split_squat",
      "lb_db_rev_lunge"
    ],
    "pattern": "squat",
    "muscles": "Quadriceps, Glutes, Hamstrings, Hip Muscles",
    "equip": "dumbbells",
    "difficulty": 3,
    "repMin": 8,
    "repMax": 10,
    "timed": false,
    "restSec": 90,
    "mistakes": "Bouncing off the bottom or letting the front knee cave inward.",
    "regression": "Bulgarian Split Squats",
    "progression": "Slow Tempo Dumbbell Bulgarian Split Squats",
    "safety": "Verify platform stability and start with light-to-moderate dumbbells."
  },
  {
    "id": "lb_band_squat",
    "name": "Resistance Band Squats",
    "category": "Lower Body",
    "primaryMuscleGroup": "Quadriceps",
    "secondaryMuscleGroups": [
      "Glutes",
      "Hamstrings"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "Resistance Bands",
    "description": "A banded squat that adds smooth ascending resistance as you stand up without needing heavy weights.",
    "instructions": [
      "Stand squarely on the center of a long resistance band with feet shoulder-width apart and loop the top end over your shoulders (or hold at shoulder height).",
      "Brace your core and keep your chest upright.",
      "Squat smoothly down until thighs are parallel to the floor with knees tracking over toes.",
      "Drive upward firmly against the band tension to stand tall."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "12–16 reps",
    "suggestedRest": "60 sec",
    "alternatives": [
      "bw_squat",
      "db_goblet",
      "lb_tempo_squat"
    ],
    "pattern": "squat",
    "muscles": "Quadriceps, Glutes, Hamstrings",
    "equip": "bands",
    "difficulty": 1,
    "repMin": 12,
    "repMax": 16,
    "timed": false,
    "restSec": 60,
    "mistakes": "Rounding the upper back under band tension or letting heels lift.",
    "regression": "Bodyweight Squats",
    "progression": "Heavier Band Pause Squats",
    "safety": "Pad the band with a shirt collar or hold it at chest height if it rubs your shoulders."
  },
  {
    "id": "bw_ham_walkout",
    "name": "Hamstring Bridge Walkouts",
    "category": "Lower Body",
    "primaryMuscleGroup": "Hamstrings",
    "secondaryMuscleGroups": [
      "Glutes"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "No Equipment",
    "description": "A bodyweight posterior-chain exercise that trains hamstring knee-flexion control through small heel steps.",
    "instructions": [
      "Lie on your back and lift your hips into a strong glute bridge with toes pulled slightly upward.",
      "Keeping your hips elevated off the floor, take small controlled steps walking your heels forward until legs are nearly straight.",
      "Pause briefly with hamstrings engaged and hips still lifted.",
      "Walk your heels smoothly back in toward your glutes to complete 1 rep."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "6–10 reps",
    "suggestedRest": "60 sec",
    "alternatives": [
      "lb_towel_ham_curl",
      "bw_sl_bridge",
      "lb_band_prone_leg_curl"
    ],
    "pattern": "hinge",
    "muscles": "Hamstrings, Glutes",
    "equip": "bodyweight",
    "difficulty": 2,
    "repMin": 6,
    "repMax": 10,
    "timed": false,
    "restSec": 60,
    "mistakes": "Dropping the hips down to the floor while walking the heels out.",
    "regression": "Single-Leg Glute Bridges",
    "progression": "Sliding Towel Hamstring Curls",
    "safety": "Start with shorter walkouts if your hamstrings cramp easily."
  },
  {
    "id": "db_rdl",
    "name": "Dumbbell Romanian Deadlifts",
    "category": "Lower Body",
    "primaryMuscleGroup": "Hamstrings",
    "secondaryMuscleGroups": [
      "Glutes",
      "Back"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "Dumbbells",
    "description": "The primary dumbbell hip-hinge exercise for developing strong, resilient hamstrings and glutes.",
    "instructions": [
      "Stand tall holding dumbbells in front of your thighs with feet hip-width apart and knees softly unlocked.",
      "Keep your spine completely flat and push your hips straight backward while letting the dumbbells glide close to your legs.",
      "Stop lowering once you feel a clear hamstring stretch (usually mid-shin) without rounding your back.",
      "Drive your hips forward smoothly and squeeze your glutes at the top."
    ],
    "suggestedSets": "3–4 sets",
    "suggestedRepsOrDuration": "8–12 reps",
    "suggestedRest": "75 sec",
    "alternatives": [
      "lb_band_rdl",
      "lb_db_stiff_dl",
      "lb_db_sl_rdl"
    ],
    "pattern": "hinge",
    "muscles": "Hamstrings, Glutes, Back",
    "equip": "dumbbells",
    "difficulty": 2,
    "repMin": 8,
    "repMax": 12,
    "timed": false,
    "restSec": 75,
    "mistakes": "Rounding the lower back or bending the knees deeply into a squat.",
    "regression": "Bodyweight Good Mornings",
    "progression": "Dumbbell Single-Leg Romanian Deadlift",
    "safety": "Keep dumbbells brushing close to your legs and stop before your lower back rounds."
  },
  {
    "id": "lb_towel_ham_curl",
    "name": "Sliding Towel Hamstring Curls",
    "category": "Lower Body",
    "primaryMuscleGroup": "Hamstrings",
    "secondaryMuscleGroups": [
      "Glutes",
      "Calves"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "No Equipment",
    "description": "A floor-based leg curl using a folded towel on a smooth surface to strengthen the hamstrings through full range.",
    "instructions": [
      "Lie on your back on a smooth floor with both heels resting on a folded towel and arms pressed into the floor for stability.",
      "Lift your hips into a bridge so your body forms a straight line from shoulders to knees.",
      "Slowly slide your heels forward until your legs are nearly straight while keeping your hips off the ground.",
      "Pull your heels smoothly back under your knees by squeezing your hamstrings hard."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "8–12 reps",
    "suggestedRest": "60 sec",
    "alternatives": [
      "bw_ham_walkout",
      "lb_sl_towel_ham_curl",
      "lb_band_prone_leg_curl"
    ],
    "pattern": "hinge",
    "muscles": "Hamstrings, Glutes, Calves",
    "equip": "bodyweight",
    "difficulty": 2,
    "repMin": 8,
    "repMax": 12,
    "timed": false,
    "restSec": 60,
    "mistakes": "Dropping the hips on the way back in or sliding out too fast.",
    "regression": "Hamstring Bridge Walkouts",
    "progression": "Single-Leg Towel Hamstring Curl",
    "safety": "Start with controlled eccentric-only reps (slide out, lower hips, reset) if needed."
  },
  {
    "id": "lb_sl_towel_ham_curl",
    "name": "Single-Leg Towel Hamstring Curl",
    "category": "Lower Body",
    "primaryMuscleGroup": "Hamstrings",
    "secondaryMuscleGroups": [
      "Glutes",
      "Hip Muscles"
    ],
    "difficultyLevel": "Advanced",
    "equipment": "No Equipment",
    "description": "An advanced unilateral sliding hamstring curl that builds high posterior-chain strength for sprinting and field sports.",
    "instructions": [
      "Lie on your back on a smooth floor with one heel on a folded towel and the other leg lifted off the ground.",
      "Drive through the working heel to lift your hips into a level single-leg bridge.",
      "Slide your working heel forward slowly under full control until your leg is nearly extended.",
      "Curl your heel smoothly back toward your glutes without dropping your pelvis, then switch legs."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "6–10 reps/side",
    "suggestedRest": "75 sec",
    "alternatives": [
      "lb_towel_ham_curl",
      "bw_ham_walkout",
      "lb_db_sl_rdl"
    ],
    "pattern": "hinge",
    "muscles": "Hamstrings, Glutes, Hip Muscles",
    "equip": "bodyweight",
    "difficulty": 3,
    "repMin": 6,
    "repMax": 10,
    "timed": false,
    "restSec": 75,
    "mistakes": "Twisting the hips or letting the lower back arch to compensate.",
    "regression": "Sliding Towel Hamstring Curls",
    "progression": "Slow 4-Second Eccentric Single-Leg Towel Curl",
    "safety": "Warm up hamstrings thoroughly before performing single-leg curls."
  },
  {
    "id": "lb_bw_good_morning",
    "name": "Bodyweight Good Mornings",
    "category": "Lower Body",
    "primaryMuscleGroup": "Hamstrings",
    "secondaryMuscleGroups": [
      "Glutes",
      "Back"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "No Equipment",
    "description": "A clean hip-hinge teaching drill that builds hamstring flexibility, glute awareness, and neutral-spine habits.",
    "instructions": [
      "Stand tall with feet hip-width apart, soft knees, and fingertips resting lightly behind your ears or across your chest.",
      "Brace your core and push your hips straight backward while keeping your back completely flat.",
      "Hinge forward until your torso is near 45 degrees and you feel a steady stretch along your hamstrings.",
      "Drive your hips forward to stand tall and squeeze your glutes gently at the top."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "12–16 reps",
    "suggestedRest": "45 sec",
    "alternatives": [
      "lb_band_good_morning",
      "lb_bw_sl_rdl",
      "db_rdl"
    ],
    "pattern": "hinge",
    "muscles": "Hamstrings, Glutes, Back",
    "equip": "bodyweight",
    "difficulty": 1,
    "repMin": 12,
    "repMax": 16,
    "timed": false,
    "restSec": 45,
    "mistakes": "Rounding the upper or lower back or pulling on the neck with your hands.",
    "regression": "Wall Hip-Tap Hinge Drill",
    "progression": "Resistance Band Good Mornings",
    "safety": "Keep movements crisp and stop hinging the moment your spine begins to round."
  },
  {
    "id": "lb_bw_sl_rdl",
    "name": "Bodyweight Single-Leg RDL",
    "category": "Lower Body",
    "primaryMuscleGroup": "Hamstrings",
    "secondaryMuscleGroups": [
      "Glutes",
      "Hip Muscles",
      "Calves"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "No Equipment",
    "description": "A balance-focused unilateral hip hinge that strengthens the hamstrings, glutes, and ankle stabilizers.",
    "instructions": [
      "Stand tall on one leg with a soft bend in your standing knee (keep a wall nearby for light balance if needed).",
      "Hinge forward at the hips while extending your free leg straight behind you, keeping hips level to the floor.",
      "Lower your torso until you feel a clear stretch in the standing hamstring.",
      "Drive through your standing heel to return upright, completing all reps before switching sides."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "8–12 reps/side",
    "suggestedRest": "45 sec",
    "alternatives": [
      "lb_db_sl_rdl",
      "lb_bw_good_morning",
      "bw_sl_bridge"
    ],
    "pattern": "hinge",
    "muscles": "Hamstrings, Glutes, Hip Muscles, Calves",
    "equip": "bodyweight",
    "difficulty": 1,
    "repMin": 8,
    "repMax": 12,
    "timed": false,
    "restSec": 45,
    "mistakes": "Opening the back hip outward toward the ceiling or rounding the spine.",
    "regression": "Kickstand Staggered-Stance Hinge",
    "progression": "Dumbbell Single-Leg Romanian Deadlift",
    "safety": "Keep your back toes pointing straight down toward the floor to keep hips square."
  },
  {
    "id": "lb_db_sl_rdl",
    "name": "Dumbbell Single-Leg Romanian Deadlift",
    "category": "Lower Body",
    "primaryMuscleGroup": "Hamstrings",
    "secondaryMuscleGroups": [
      "Glutes",
      "Hip Muscles",
      "Calves"
    ],
    "difficultyLevel": "Advanced",
    "equipment": "Dumbbells",
    "description": "A weighted single-leg hip hinge ideal for building unilateral hamstring strength and athletic stability.",
    "instructions": [
      "Hold a dumbbell in one or both hands and balance on one softly bent leg.",
      "Keep your back flat and hinge at the hips, lowering the dumbbell close to your standing shin as your free leg extends straight back.",
      "Keep your pelvis square to the floor and stop when you feel a strong hamstring stretch.",
      "Drive through your standing heel to return tall and squeeze your glute at the top."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "8–10 reps/side",
    "suggestedRest": "75 sec",
    "alternatives": [
      "db_rdl",
      "lb_bw_sl_rdl",
      "lb_sl_towel_ham_curl"
    ],
    "pattern": "hinge",
    "muscles": "Hamstrings, Glutes, Hip Muscles, Calves",
    "equip": "dumbbells",
    "difficulty": 3,
    "repMin": 8,
    "repMax": 10,
    "timed": false,
    "restSec": 75,
    "mistakes": "Rotating the hips open or letting the dumbbell drift far ahead of the foot.",
    "regression": "Bodyweight Single-Leg RDL",
    "progression": "Pause-Bottom Single-Leg Dumbbell RDL",
    "safety": "Use light-to-moderate dumbbells and keep the non-working toes lightly resting on the floor (kickstand) if balance is shaky."
  },
  {
    "id": "lb_db_stiff_dl",
    "name": "Dumbbell Stiff-Legged Deadlift",
    "category": "Lower Body",
    "primaryMuscleGroup": "Hamstrings",
    "secondaryMuscleGroups": [
      "Glutes",
      "Back"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "Dumbbells",
    "description": "A straighter-knee hip hinge emphasizing deep hamstring lengthening under controlled moderate dumbbell load.",
    "instructions": [
      "Stand with feet narrower than hip-width holding dumbbells in front of your thighs, knees unlocked but straighter than an RDL.",
      "Brace your core, keep your spine neutral, and hinge forward smoothly from the hips.",
      "Lower the dumbbells close to your shins until you feel a firm hamstring stretch without rounding.",
      "Drive your hips forward cleanly to return to standing."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "8–12 reps",
    "suggestedRest": "75 sec",
    "alternatives": [
      "db_rdl",
      "lb_db_sumo_rdl",
      "lb_band_rdl"
    ],
    "pattern": "hinge",
    "muscles": "Hamstrings, Glutes, Back",
    "equip": "dumbbells",
    "difficulty": 2,
    "repMin": 8,
    "repMax": 12,
    "timed": false,
    "restSec": 75,
    "mistakes": "Locking the knees rigidly backward or rounding the lower back to chase extra depth.",
    "regression": "Dumbbell Romanian Deadlifts",
    "progression": "Tempo 3-Second Stiff-Legged Deadlift",
    "safety": "Never lock knees aggressively; prioritize a flat back over how low the weights go."
  },
  {
    "id": "lb_db_sumo_rdl",
    "name": "Dumbbell Sumo Romanian Deadlift",
    "category": "Lower Body",
    "primaryMuscleGroup": "Hamstrings",
    "secondaryMuscleGroups": [
      "Glutes",
      "Hip Muscles"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "Dumbbells",
    "description": "A wide-stance dumbbell hip hinge that pairs hamstring tension with inner-thigh (adductor) and glute work.",
    "instructions": [
      "Stand in a wide stance with toes angled outward about 30 degrees and hold dumbbells hanging vertically between your thighs.",
      "Unlock your knees slightly, brace your core, and push your hips straight back with a flat spine.",
      "Lower the dumbbells between your legs until you feel a clear stretch in your hamstrings and inner thighs.",
      "Drive your hips forward to stand tall, squeezing your glutes at the top."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "10–14 reps",
    "suggestedRest": "60 sec",
    "alternatives": [
      "db_rdl",
      "lb_db_sumo_squat",
      "lb_band_rdl"
    ],
    "pattern": "hinge",
    "muscles": "Hamstrings, Glutes, Hip Muscles",
    "equip": "dumbbells",
    "difficulty": 2,
    "repMin": 10,
    "repMax": 14,
    "timed": false,
    "restSec": 60,
    "mistakes": "Turning the hinge into a squat or letting the knees collapse inward.",
    "regression": "Dumbbell Romanian Deadlifts",
    "progression": "Pause Sumo Romanian Deadlift",
    "safety": "Keep knees tracking in line with your angled toes throughout."
  },
  {
    "id": "lb_band_good_morning",
    "name": "Resistance Band Good Mornings",
    "category": "Lower Body",
    "primaryMuscleGroup": "Hamstrings",
    "secondaryMuscleGroups": [
      "Glutes",
      "Back"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "Resistance Bands",
    "description": "A hip hinge loaded smoothly by a resistance band looped underfoot and across the upper back.",
    "instructions": [
      "Stand squarely on a long resistance band with feet hip-width apart and drape the top loop across your upper back (below your neck).",
      "Hold the band gently near your collarbone, soften your knees, and brace your core.",
      "Push your hips straight back with a flat spine until your torso nears 45 degrees.",
      "Drive your hips forward against the band tension to stand tall."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "12–16 reps",
    "suggestedRest": "45 sec",
    "alternatives": [
      "lb_bw_good_morning",
      "lb_band_rdl",
      "db_rdl"
    ],
    "pattern": "hinge",
    "muscles": "Hamstrings, Glutes, Back",
    "equip": "bands",
    "difficulty": 1,
    "repMin": 12,
    "repMax": 16,
    "timed": false,
    "restSec": 45,
    "mistakes": "Placing the band directly on the neck or rounding the lower back.",
    "regression": "Bodyweight Good Mornings",
    "progression": "Heavier Band Good Mornings",
    "safety": "Always rest the band across the muscular upper back, never across the neck."
  },
  {
    "id": "lb_band_rdl",
    "name": "Resistance Band Romanian Deadlift",
    "category": "Lower Body",
    "primaryMuscleGroup": "Hamstrings",
    "secondaryMuscleGroups": [
      "Glutes",
      "Back"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "Resistance Bands",
    "description": "A portable banded hip hinge that teaches crisp lockout and hamstring control with zero weights.",
    "instructions": [
      "Stand on the middle of a resistance band with feet hip-width apart and grip the band lower down so there is tension at the bottom.",
      "Brace your core, soften your knees, and hinge your hips straight back with a flat spine.",
      "Lower your hands close to your shins until you feel a clear hamstring stretch.",
      "Drive your hips forward smoothly to stand tall against increasing band tension."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "12–16 reps",
    "suggestedRest": "45 sec",
    "alternatives": [
      "db_rdl",
      "lb_band_good_morning",
      "lb_band_pull_through"
    ],
    "pattern": "hinge",
    "muscles": "Hamstrings, Glutes, Back",
    "equip": "bands",
    "difficulty": 1,
    "repMin": 12,
    "repMax": 16,
    "timed": false,
    "restSec": 45,
    "mistakes": "Rounding the back or pulling upward with the arms instead of hinging through the hips.",
    "regression": "Bodyweight Good Mornings",
    "progression": "Single-Leg Band RDL",
    "safety": "Keep your shoulders packed back and spine neutral throughout."
  },
  {
    "id": "lb_band_prone_leg_curl",
    "name": "Resistance Band Prone Leg Curls",
    "category": "Lower Body",
    "primaryMuscleGroup": "Hamstrings",
    "secondaryMuscleGroups": [
      "Calves"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "Resistance Bands",
    "description": "An isolated knee-flexion hamstring exercise performed lying face down with a low-anchored resistance band.",
    "instructions": [
      "Anchor a resistance band securely at floor level and loop the other end comfortably around one or both ankles.",
      "Lie face down on a mat far enough away to create light starting tension, resting your forehead on your hands.",
      "Keep your hips pressed flat into the mat and curl your heel smoothly toward your glutes.",
      "Pause 1 second at the top, then straighten your leg slowly back to the start."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "12–16 reps/side",
    "suggestedRest": "45 sec",
    "alternatives": [
      "lb_towel_ham_curl",
      "bw_ham_walkout",
      "lb_band_rdl"
    ],
    "pattern": "hinge",
    "muscles": "Hamstrings, Calves",
    "equip": "bands",
    "difficulty": 1,
    "repMin": 12,
    "repMax": 16,
    "timed": false,
    "restSec": 45,
    "mistakes": "Lifting the hips off the mat as you curl or letting the band snap the leg straight.",
    "regression": "Lighter Band Prone Leg Curl",
    "progression": "Pause-Top Band Leg Curls",
    "safety": "Check that the floor-level anchor is completely secure before starting."
  },
  {
    "id": "bw_glute_bridge",
    "name": "Glute Bridges",
    "category": "Lower Body",
    "primaryMuscleGroup": "Glutes",
    "secondaryMuscleGroups": [
      "Hamstrings",
      "Hip Muscles"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "No Equipment",
    "description": "A foundational floor hip-extension movement that safely activates and strengthens the glutes.",
    "instructions": [
      "Lie on your back with knees bent, feet flat hip-width apart, and heels comfortably close to your glutes.",
      "Brace your core and drive evenly through both heels to lift your hips until torso and thighs align.",
      "Squeeze your glutes firmly for 2 seconds at the top without overarching your lower back.",
      "Lower your hips smoothly back to the mat and repeat."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "12–18 reps",
    "suggestedRest": "45 sec",
    "alternatives": [
      "lb_march_bridge",
      "bw_sl_bridge",
      "lb_band_glute_bridge"
    ],
    "pattern": "hinge",
    "muscles": "Glutes, Hamstrings, Hip Muscles",
    "equip": "bodyweight",
    "difficulty": 1,
    "repMin": 12,
    "repMax": 18,
    "timed": false,
    "restSec": 45,
    "mistakes": "Overarching the lower back instead of squeezing the glutes.",
    "regression": "Short-Hold Glute Bridges",
    "progression": "Single-Leg Glute Bridges",
    "safety": "Keep ribs tucked down at the top so the work stays in the glutes."
  },
  {
    "id": "bw_sl_bridge",
    "name": "Single-Leg Glute Bridges",
    "category": "Lower Body",
    "primaryMuscleGroup": "Glutes",
    "secondaryMuscleGroups": [
      "Hamstrings",
      "Hip Muscles"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "No Equipment",
    "description": "A unilateral bridge progression that doubles glute demand and challenges pelvic stability.",
    "instructions": [
      "Lie on your back with one foot planted flat and the opposite leg extended straight out at knee height.",
      "Drive firmly through your planted heel to lift your hips straight up until torso and thigh align.",
      "Keep both hip bones completely level and squeeze your working glute for 1 second.",
      "Lower smoothly back to the floor, finishing all reps before switching sides."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "10–14 reps/side",
    "suggestedRest": "60 sec",
    "alternatives": [
      "bw_glute_bridge",
      "lb_elevated_bridge",
      "lb_db_glute_bridge"
    ],
    "pattern": "hinge",
    "muscles": "Glutes, Hamstrings, Hip Muscles",
    "equip": "bodyweight",
    "difficulty": 2,
    "repMin": 10,
    "repMax": 14,
    "timed": false,
    "restSec": 60,
    "mistakes": "Letting the unsupported side of the pelvis drop downward.",
    "regression": "Marching Glute Bridge",
    "progression": "Feet-Elevated Single-Leg Glute Bridge",
    "safety": "Keep your planted foot close enough to avoid hamstring cramping."
  },
  {
    "id": "lb_frog_pump",
    "name": "Bodyweight Frog Pumps",
    "category": "Lower Body",
    "primaryMuscleGroup": "Glutes",
    "secondaryMuscleGroups": [
      "Hip Muscles"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "No Equipment",
    "description": "A high-rep glute isolation bridge performed with soles of the feet together to maximize glute activation.",
    "instructions": [
      "Lie on your back, bring the soles of your feet together, and let your knees open comfortably outward.",
      "Tuck your chin slightly and press the backs of your arms into the floor for stability.",
      "Drive through the outer edges of your feet to lift your hips and squeeze your glutes hard at the top.",
      "Lower under control until your glutes lightly touch the mat and repeat smoothly."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "15–22 reps",
    "suggestedRest": "45 sec",
    "alternatives": [
      "bw_glute_bridge",
      "lb_band_glute_bridge",
      "lb_clamshell"
    ],
    "pattern": "hinge",
    "muscles": "Glutes, Hip Muscles",
    "equip": "bodyweight",
    "difficulty": 1,
    "repMin": 15,
    "repMax": 22,
    "timed": false,
    "restSec": 45,
    "mistakes": "Hyperextending the lower back instead of keeping the ribs tucked down.",
    "regression": "Glute Bridges",
    "progression": "Pause-Top Frog Pumps",
    "safety": "Keep the range controlled and pain-free for the hips."
  },
  {
    "id": "lb_march_bridge",
    "name": "Marching Glute Bridge",
    "category": "Lower Body",
    "primaryMuscleGroup": "Glutes",
    "secondaryMuscleGroups": [
      "Hamstrings",
      "Hip Muscles"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "No Equipment",
    "description": "An intermediate bridge between two-leg and single-leg bridges that builds hip stability under alternating load.",
    "instructions": [
      "Lift into a solid two-leg glute bridge with your core braced and ribs tucked.",
      "Without letting your hips drop or twist, slowly lift your right knee up toward your chest.",
      "Place your right foot cleanly back on the floor and smoothly lift your left knee.",
      "Alternate controlled marches for the full rep count while keeping hips level."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "12–18 marches (total)",
    "suggestedRest": "45 sec",
    "alternatives": [
      "bw_glute_bridge",
      "bw_sl_bridge",
      "lb_elevated_bridge"
    ],
    "pattern": "hinge",
    "muscles": "Glutes, Hamstrings, Hip Muscles",
    "equip": "bodyweight",
    "difficulty": 1,
    "repMin": 12,
    "repMax": 18,
    "timed": false,
    "restSec": 45,
    "mistakes": "Letting the hips sink or rock side to side when lifting a foot.",
    "regression": "Glute Bridges",
    "progression": "Single-Leg Glute Bridges",
    "safety": "Reset your bridge height briefly if your pelvis begins to sag."
  },
  {
    "id": "lb_elevated_bridge",
    "name": "Feet-Elevated Glute Bridges",
    "category": "Lower Body",
    "primaryMuscleGroup": "Glutes",
    "secondaryMuscleGroups": [
      "Hamstrings"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "No Equipment",
    "description": "A longer-range glute bridge with feet elevated on a sturdy low step for deeper hip extension.",
    "instructions": [
      "Lie on your back and place your heels securely on a sturdy, non-slip low step or bench with knees bent around 90 degrees.",
      "Brace your core and drive through your heels to lift your hips high until thighs and torso align.",
      "Squeeze your glutes firmly for 1–2 seconds at the top.",
      "Lower slowly all the way back to the mat under full control."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "12–16 reps",
    "suggestedRest": "60 sec",
    "alternatives": [
      "bw_sl_bridge",
      "lb_db_glute_bridge",
      "bw_glute_bridge"
    ],
    "pattern": "hinge",
    "muscles": "Glutes, Hamstrings",
    "equip": "bodyweight",
    "difficulty": 2,
    "repMin": 12,
    "repMax": 16,
    "timed": false,
    "restSec": 60,
    "mistakes": "Pushing backward off the step or overarching the lower back.",
    "regression": "Glute Bridges",
    "progression": "Single-Leg Feet-Elevated Bridge",
    "safety": "Use only a solid, non-slip elevation that cannot slide away."
  },
  {
    "id": "lb_curtsy_lunge",
    "name": "Bodyweight Curtsy Lunges",
    "category": "Lower Body",
    "primaryMuscleGroup": "Glutes",
    "secondaryMuscleGroups": [
      "Quadriceps",
      "Hip Muscles"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "No Equipment",
    "description": "A diagonal-step lunge variation that emphasizes the glute medius and lateral hip stability.",
    "instructions": [
      "Stand tall with feet hip-width apart and hands on your hips.",
      "Step your right foot smoothly back and slightly across behind your left leg, keeping your hips facing forward.",
      "Lower your back knee gently toward the floor while keeping your front knee aligned over your front toes.",
      "Drive through your front heel to stand tall and alternate sides."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "10–12 reps/side",
    "suggestedRest": "60 sec",
    "alternatives": [
      "lb_db_curtsy_lunge",
      "bw_rev_lunge",
      "lb_side_lunge"
    ],
    "pattern": "squat",
    "muscles": "Glutes, Quadriceps, Hip Muscles",
    "equip": "bodyweight",
    "difficulty": 2,
    "repMin": 10,
    "repMax": 12,
    "timed": false,
    "restSec": 60,
    "mistakes": "Stepping too far across, which twists the front knee awkwardly.",
    "regression": "Reverse Lunges",
    "progression": "Dumbbell Curtsy Lunges",
    "safety": "Keep the crossover step modest and stop if you feel knee twisting."
  },
  {
    "id": "lb_step_up",
    "name": "Sturdy Platform Step-Ups",
    "category": "Lower Body",
    "primaryMuscleGroup": "Glutes",
    "secondaryMuscleGroups": [
      "Quadriceps",
      "Calves",
      "Hip Muscles"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "No Equipment",
    "description": "A practical single-leg stepping exercise that builds glute drive, knee stability, and stair/hill power.",
    "instructions": [
      "Stand facing a verified sturdy, non-slip low step or stair and plant your entire right foot flat on top.",
      "Lean your torso slightly forward over your front foot and drive straight up through your right glute and heel.",
      "Stand tall on top of the step without pushing off aggressively with your back toes.",
      "Lower yourself back down slowly over 2–3 seconds before repeating."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "10–14 reps/side",
    "suggestedRest": "60 sec",
    "alternatives": [
      "lb_db_step_up",
      "bw_rev_lunge",
      "lb_split_squat"
    ],
    "pattern": "squat",
    "muscles": "Glutes, Quadriceps, Calves, Hip Muscles",
    "equip": "bodyweight",
    "difficulty": 1,
    "repMin": 10,
    "repMax": 14,
    "timed": false,
    "restSec": 60,
    "mistakes": "Launching off the bottom foot or dropping quickly on the way down.",
    "regression": "Lower Step Height Step-Ups",
    "progression": "Dumbbell Step-Ups",
    "safety": "Only use a solid, immovable step or stair—never a wobbly chair."
  },
  {
    "id": "lb_db_glute_bridge",
    "name": "Dumbbell Weighted Glute Bridge",
    "category": "Lower Body",
    "primaryMuscleGroup": "Glutes",
    "secondaryMuscleGroups": [
      "Hamstrings"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "Dumbbells",
    "description": "A loaded floor glute bridge with a dumbbell resting securely across the hips for progressive glute strength.",
    "instructions": [
      "Lie on your back with knees bent, feet flat, and place a padded dumbbell horizontally across your hip crease, holding it steady with both hands.",
      "Brace your core and drive through your heels to lift your hips until thighs and torso align.",
      "Pause for 2 seconds at the top with a strong glute squeeze.",
      "Lower smoothly back to the mat while keeping hands steadying the dumbbell."
    ],
    "suggestedSets": "3–4 sets",
    "suggestedRepsOrDuration": "10–15 reps",
    "suggestedRest": "60 sec",
    "alternatives": [
      "bw_glute_bridge",
      "lb_band_glute_bridge",
      "lb_elevated_bridge"
    ],
    "pattern": "hinge",
    "muscles": "Glutes, Hamstrings",
    "equip": "dumbbells",
    "difficulty": 2,
    "repMin": 10,
    "repMax": 15,
    "timed": false,
    "restSec": 60,
    "mistakes": "Letting the dumbbell roll toward the ribs or arching the lower back.",
    "regression": "Glute Bridges",
    "progression": "Single-Leg Dumbbell Glute Bridge",
    "safety": "Fold a towel under the dumbbell for hip comfort and hold it with both hands."
  },
  {
    "id": "lb_db_sumo_squat",
    "name": "Dumbbell Sumo Squats",
    "category": "Lower Body",
    "primaryMuscleGroup": "Glutes",
    "secondaryMuscleGroups": [
      "Quadriceps",
      "Hip Muscles",
      "Hamstrings"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "Dumbbells",
    "description": "A wide-stance squat holding one dumbbell between the legs to target the glutes, inner thighs, and quads.",
    "instructions": [
      "Stand wider than shoulder-width with toes turned out 30–40 degrees and hold one dumbbell vertically between your thighs with both hands.",
      "Keep your chest tall and brace your core.",
      "Squat straight down, pushing your knees gently outward in line with your toes.",
      "Drive evenly through your feet to stand tall and squeeze your glutes at the top."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "10–14 reps",
    "suggestedRest": "60 sec",
    "alternatives": [
      "db_goblet",
      "lb_db_sumo_rdl",
      "bw_squat"
    ],
    "pattern": "squat",
    "muscles": "Glutes, Quadriceps, Hip Muscles, Hamstrings",
    "equip": "dumbbells",
    "difficulty": 1,
    "repMin": 10,
    "repMax": 14,
    "timed": false,
    "restSec": 60,
    "mistakes": "Letting knees collapse inward or leaning the chest far forward.",
    "regression": "Bodyweight Sumo Squats",
    "progression": "Pause-Bottom Dumbbell Sumo Squats",
    "safety": "Keep shoulders back and avoid letting the dumbbell pull your spine into rounding."
  },
  {
    "id": "lb_db_curtsy_lunge",
    "name": "Dumbbell Curtsy Lunges",
    "category": "Lower Body",
    "primaryMuscleGroup": "Glutes",
    "secondaryMuscleGroups": [
      "Quadriceps",
      "Hip Muscles"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "Dumbbells",
    "description": "A weighted diagonal lunge that builds glute strength and single-leg hip control.",
    "instructions": [
      "Stand tall holding light-to-moderate dumbbells at your sides.",
      "Step one foot smoothly back and slightly across behind your standing leg, keeping hips square forward.",
      "Lower your back knee gently toward the floor under full control.",
      "Drive through your front heel to stand tall and alternate sides."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "8–12 reps/side",
    "suggestedRest": "60 sec",
    "alternatives": [
      "lb_curtsy_lunge",
      "lb_db_rev_lunge",
      "lb_db_lateral_lunge"
    ],
    "pattern": "squat",
    "muscles": "Glutes, Quadriceps, Hip Muscles",
    "equip": "dumbbells",
    "difficulty": 2,
    "repMin": 8,
    "repMax": 12,
    "timed": false,
    "restSec": 60,
    "mistakes": "Stepping too far across or swinging the dumbbells for balance.",
    "regression": "Bodyweight Curtsy Lunges",
    "progression": "Tempo Pause Dumbbell Curtsy Lunges",
    "safety": "Keep your crossover angle modest to protect the front knee."
  },
  {
    "id": "lb_db_step_up",
    "name": "Dumbbell Step-Ups",
    "category": "Lower Body",
    "primaryMuscleGroup": "Glutes",
    "secondaryMuscleGroups": [
      "Quadriceps",
      "Calves",
      "Hip Muscles"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "Dumbbells",
    "description": "A weighted unilateral step-up building strong glutes, quads, and balance with minimal joint stress.",
    "instructions": [
      "Hold dumbbells at your sides and place your entire working foot flat on a sturdy, non-slip low step.",
      "Drive straight up through your top heel and glute to stand tall on the step.",
      "Pause briefly at the top with hips level.",
      "Lower your trailing foot back to the floor slowly over 2–3 seconds."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "8–12 reps/side",
    "suggestedRest": "75 sec",
    "alternatives": [
      "lb_step_up",
      "lb_db_rev_lunge",
      "db_split_squat"
    ],
    "pattern": "squat",
    "muscles": "Glutes, Quadriceps, Calves, Hip Muscles",
    "equip": "dumbbells",
    "difficulty": 2,
    "repMin": 8,
    "repMax": 12,
    "timed": false,
    "restSec": 75,
    "mistakes": "Pushing off the ground foot or dropping quickly off the step.",
    "regression": "Sturdy Platform Step-Ups",
    "progression": "Higher-Control Tempo Dumbbell Step-Ups",
    "safety": "Use only a solid, immovable step and keep weights manageable."
  },
  {
    "id": "lb_band_glute_bridge",
    "name": "Resistance Band Glute Bridge with Abduction",
    "category": "Lower Body",
    "primaryMuscleGroup": "Glutes",
    "secondaryMuscleGroups": [
      "Hip Muscles",
      "Hamstrings"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "Resistance Bands",
    "description": "A banded glute bridge that adds outward knee pressure to fire both the glute maximus and glute medius.",
    "instructions": [
      "Loop a mini or tied resistance band just above your knees and lie on your back with knees bent, feet hip-width apart.",
      "Drive through your heels to lift your hips into a strong bridge while pressing knees gently outward against the band.",
      "At the top, pulse your knees slightly further outward once while keeping hips high.",
      "Lower your hips smoothly back to the mat and repeat."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "12–18 reps",
    "suggestedRest": "45 sec",
    "alternatives": [
      "bw_glute_bridge",
      "lb_frog_pump",
      "lb_band_clamshell"
    ],
    "pattern": "hinge",
    "muscles": "Glutes, Hip Muscles, Hamstrings",
    "equip": "bands",
    "difficulty": 1,
    "repMin": 12,
    "repMax": 18,
    "timed": false,
    "restSec": 45,
    "mistakes": "Letting the band pull the knees inward or overarching the lower back.",
    "regression": "Glute Bridges",
    "progression": "Single-Leg Banded Glute Bridge",
    "safety": "Keep feet flat and ribs tucked down throughout."
  },
  {
    "id": "lb_band_pull_through",
    "name": "Resistance Band Hip Pull-Through",
    "category": "Lower Body",
    "primaryMuscleGroup": "Glutes",
    "secondaryMuscleGroups": [
      "Hamstrings"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "Resistance Bands",
    "description": "A horizontal-vector banded hip hinge that teaches crisp glute lockout with minimal lower-back stress.",
    "instructions": [
      "Anchor a resistance band securely at low ankle height, face away from the anchor, and straddle the band.",
      "Step forward a couple of steps holding the band between your legs with straight arms.",
      "Soften your knees and hinge your hips back cleanly while letting your hands travel smoothly between your thighs.",
      "Drive your hips forward powerfully to stand tall, squeezing your glutes without leaning back."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "12–16 reps",
    "suggestedRest": "60 sec",
    "alternatives": [
      "lb_band_rdl",
      "db_rdl",
      "bw_glute_bridge"
    ],
    "pattern": "hinge",
    "muscles": "Glutes, Hamstrings",
    "equip": "bands",
    "difficulty": 2,
    "repMin": 12,
    "repMax": 16,
    "timed": false,
    "restSec": 60,
    "mistakes": "Pulling the band with your arms or leaning backward at the top.",
    "regression": "Resistance Band Romanian Deadlift",
    "progression": "Heavier Band Pull-Through",
    "safety": "Verify the low anchor is completely solid before stepping forward."
  },
  {
    "id": "bw_calf_raise",
    "name": "Single-Leg Calf Raises",
    "category": "Lower Body",
    "primaryMuscleGroup": "Calves",
    "secondaryMuscleGroups": [
      "Hip Muscles"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "No Equipment",
    "description": "A unilateral standing calf raise building ankle stability, foot strength, and calf endurance.",
    "instructions": [
      "Stand near a wall for light fingertip balance and lift one foot slightly off the floor.",
      "Rise as high as possible onto the ball of your standing foot, keeping your ankle aligned straight.",
      "Pause for 1 full second at the top peak contraction.",
      "Lower your heel slowly over 2–3 seconds back to the floor, then switch sides."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "12–18 reps/side",
    "suggestedRest": "45 sec",
    "alternatives": [
      "lb_two_leg_calf_raise",
      "lb_elevated_calf_raise",
      "lb_db_sl_calf_raise"
    ],
    "pattern": "hinge",
    "muscles": "Calves, Hip Muscles",
    "equip": "bodyweight",
    "difficulty": 1,
    "repMin": 12,
    "repMax": 18,
    "timed": false,
    "restSec": 45,
    "mistakes": "Bouncing rapidly at the bottom or rolling outward onto the pinky toe.",
    "regression": "Standing Two-Leg Calf Raises",
    "progression": "Dumbbell Single-Leg Calf Raises",
    "safety": "Press evenly through the big-toe and second-toe mounds to keep ankles stable."
  },
  {
    "id": "lb_two_leg_calf_raise",
    "name": "Standing Two-Leg Calf Raises",
    "category": "Lower Body",
    "primaryMuscleGroup": "Calves",
    "secondaryMuscleGroups": [
      "Quadriceps"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "No Equipment",
    "description": "A foundational bilateral calf exercise suitable for beginners building lower-leg strength and balance.",
    "instructions": [
      "Stand tall with feet hip-width apart and fingertips resting lightly on a wall or counter for balance.",
      "Push smoothly up onto the balls of both feet as high as you can.",
      "Hold the peak contraction for 1–2 seconds with knees straight but not locked aggressively.",
      "Lower both heels slowly over 2–3 seconds back to the floor."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "15–20 reps",
    "suggestedRest": "45 sec",
    "alternatives": [
      "bw_calf_raise",
      "lb_elevated_calf_raise",
      "lb_bent_knee_calf_raise"
    ],
    "pattern": "hinge",
    "muscles": "Calves, Quadriceps",
    "equip": "bodyweight",
    "difficulty": 1,
    "repMin": 15,
    "repMax": 20,
    "timed": false,
    "restSec": 45,
    "mistakes": "Rushing reps with ankle bounce instead of pausing at the top.",
    "regression": "Seated Calf Raises",
    "progression": "Single-Leg Calf Raises",
    "safety": "Keep ankles straight and controlled on every repetition."
  },
  {
    "id": "lb_elevated_calf_raise",
    "name": "Step-Elevated Calf Raises",
    "category": "Lower Body",
    "primaryMuscleGroup": "Calves",
    "secondaryMuscleGroups": [
      "Hamstrings"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "No Equipment",
    "description": "A full-range standing calf raise performed on a sturdy step to train both the deep stretch and top contraction.",
    "instructions": [
      "Stand with the balls of your feet on the edge of a sturdy stair or low step, holding a railing or wall for balance.",
      "Lower your heels slowly below step level until you feel a comfortable calf stretch.",
      "Press smoothly up as high as possible onto the balls of your feet and pause 1 second.",
      "Lower slowly over 3 seconds back into the stretch."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "12–18 reps",
    "suggestedRest": "45 sec",
    "alternatives": [
      "lb_two_leg_calf_raise",
      "bw_calf_raise",
      "lb_db_standing_calf_raise"
    ],
    "pattern": "hinge",
    "muscles": "Calves, Hamstrings",
    "equip": "bodyweight",
    "difficulty": 2,
    "repMin": 12,
    "repMax": 18,
    "timed": false,
    "restSec": 45,
    "mistakes": "Bouncing at the bottom of the stretch or standing on an unstable object.",
    "regression": "Standing Two-Leg Calf Raises",
    "progression": "Single-Leg Elevated Calf Raises",
    "safety": "Hold a solid wall or handrail and wear non-slip footwear."
  },
  {
    "id": "lb_bent_knee_calf_raise",
    "name": "Bent-Knee Soleus Calf Raises",
    "category": "Lower Body",
    "primaryMuscleGroup": "Calves",
    "secondaryMuscleGroups": [
      "Quadriceps"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "No Equipment",
    "description": "A slightly bent-knee calf raise that shifts emphasis to the deeper soleus muscle for running durability.",
    "instructions": [
      "Stand facing a wall with palms resting lightly against it and bend both knees roughly 20–30 degrees.",
      "Maintain that exact knee bend throughout the entire set without bobbing up and down.",
      "Lift both heels as high as possible off the floor and pause 1 second at the top.",
      "Lower your heels smoothly back to the ground under control."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "15–20 reps",
    "suggestedRest": "45 sec",
    "alternatives": [
      "lb_two_leg_calf_raise",
      "lb_band_seated_calf_press",
      "bw_calf_raise"
    ],
    "pattern": "hinge",
    "muscles": "Calves, Quadriceps",
    "equip": "bodyweight",
    "difficulty": 1,
    "repMin": 15,
    "repMax": 20,
    "timed": false,
    "restSec": 45,
    "mistakes": "Straightening the knees as you rise up instead of keeping them bent.",
    "regression": "Seated Bodyweight Calf Raises",
    "progression": "Single-Leg Bent-Knee Calf Raises",
    "safety": "Keep movements smooth to build Achilles and soleus resilience."
  },
  {
    "id": "lb_tibialis_raise",
    "name": "Wall Tibialis Raises",
    "category": "Lower Body",
    "primaryMuscleGroup": "Calves",
    "secondaryMuscleGroups": [
      "Quadriceps"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "No Equipment",
    "description": "A front-of-shin strengthening drill that balances calf training and helps protect against shin splints.",
    "instructions": [
      "Stand with your back leaning smoothly against a wall and walk your feet 1–2 feet forward, keeping legs straight.",
      "Pull your toes and forefeet straight up toward your shins as high as possible while heels stay planted.",
      "Hold the top squeeze for 1 second, feeling the front of your shins work.",
      "Lower your toes slowly back toward the floor without slapping them down."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "15–20 reps",
    "suggestedRest": "45 sec",
    "alternatives": [
      "lb_two_leg_calf_raise",
      "lb_bent_knee_calf_raise",
      "lb_band_seated_calf_press"
    ],
    "pattern": "hinge",
    "muscles": "Calves, Quadriceps",
    "equip": "bodyweight",
    "difficulty": 1,
    "repMin": 15,
    "repMax": 20,
    "timed": false,
    "restSec": 45,
    "mistakes": "Bending the knees or rushing the lowering phase.",
    "regression": "Closer-to-Wall Tibialis Raises",
    "progression": "Farther-From-Wall Tibialis Raises",
    "safety": "Adjust foot distance from the wall to scale difficulty cleanly."
  },
  {
    "id": "lb_db_standing_calf_raise",
    "name": "Dumbbell Standing Calf Raises",
    "category": "Lower Body",
    "primaryMuscleGroup": "Calves",
    "secondaryMuscleGroups": [
      "Hip Muscles"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "Dumbbells",
    "description": "A weighted bilateral calf raise holding dumbbells at your sides to build lower-leg strength.",
    "instructions": [
      "Stand tall with feet hip-width apart holding dumbbells at your sides (near a wall if needed).",
      "Rise smoothly onto the balls of both feet as high as possible.",
      "Pause for 1–2 seconds at the peak contraction while keeping your core braced.",
      "Lower your heels slowly over 3 seconds back to the floor."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "12–16 reps",
    "suggestedRest": "45 sec",
    "alternatives": [
      "lb_two_leg_calf_raise",
      "lb_db_sl_calf_raise",
      "lb_elevated_calf_raise"
    ],
    "pattern": "hinge",
    "muscles": "Calves, Hip Muscles",
    "equip": "dumbbells",
    "difficulty": 2,
    "repMin": 12,
    "repMax": 16,
    "timed": false,
    "restSec": 45,
    "mistakes": "Using body bounce or rolling outward on the ankles.",
    "regression": "Standing Two-Leg Calf Raises",
    "progression": "Dumbbell Single-Leg Calf Raises",
    "safety": "Keep ankles aligned straight and use a controlled tempo."
  },
  {
    "id": "lb_db_sl_calf_raise",
    "name": "Dumbbell Single-Leg Calf Raises",
    "category": "Lower Body",
    "primaryMuscleGroup": "Calves",
    "secondaryMuscleGroups": [
      "Hip Muscles"
    ],
    "difficultyLevel": "Advanced",
    "equipment": "Dumbbells",
    "description": "A loaded single-leg calf raise combining heavy unilateral calf stimulus with ankle stability.",
    "instructions": [
      "Hold one dumbbell in the same-side hand as your working leg and rest your free hand lightly on a wall for balance.",
      "Lift your non-working foot slightly behind you.",
      "Rise high onto the ball of your working foot, pausing 1 full second at the top.",
      "Lower your heel slowly over 3 seconds to the floor, finishing all reps before switching sides."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "10–14 reps/side",
    "suggestedRest": "60 sec",
    "alternatives": [
      "bw_calf_raise",
      "lb_db_standing_calf_raise",
      "lb_elevated_calf_raise"
    ],
    "pattern": "hinge",
    "muscles": "Calves, Hip Muscles",
    "equip": "dumbbells",
    "difficulty": 3,
    "repMin": 10,
    "repMax": 14,
    "timed": false,
    "restSec": 60,
    "mistakes": "Rushing the lowering phase or letting the ankle wobble outward.",
    "regression": "Single-Leg Calf Raises",
    "progression": "Elevated Dumbbell Single-Leg Calf Raises",
    "safety": "Hold a solid wall for balance so all focus stays on controlled ankle mechanics."
  },
  {
    "id": "lb_band_seated_calf_press",
    "name": "Resistance Band Seated Calf Press",
    "category": "Lower Body",
    "primaryMuscleGroup": "Calves",
    "secondaryMuscleGroups": [
      "Hamstrings"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "Resistance Bands",
    "description": "A zero-impact seated calf exercise using a resistance band around the forefoot for controlled ankle plantarflexion.",
    "instructions": [
      "Sit tall on the floor with legs extended straight ahead and loop a resistance band securely around the ball of one or both feet.",
      "Hold the ends firmly at hip level to create steady starting tension.",
      "Point your toes smoothly forward against the band like pressing a gas pedal, squeezing your calves for 1 second.",
      "Return slowly back toward your shins under full control."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "15–20 reps",
    "suggestedRest": "45 sec",
    "alternatives": [
      "lb_two_leg_calf_raise",
      "lb_bent_knee_calf_raise",
      "bw_calf_raise"
    ],
    "pattern": "hinge",
    "muscles": "Calves, Hamstrings",
    "equip": "bands",
    "difficulty": 1,
    "repMin": 15,
    "repMax": 20,
    "timed": false,
    "restSec": 45,
    "mistakes": "Letting the band slip off the toes or bending the elbows to yank the band.",
    "regression": "Lighter Resistance Band",
    "progression": "Single-Leg Heavier Band Calf Press",
    "safety": "Wrap the band cleanly across the ball of your shoe/foot so it cannot slip toward your face."
  },
  {
    "id": "lb_side_lunge",
    "name": "Bodyweight Lateral Lunges",
    "category": "Lower Body",
    "primaryMuscleGroup": "Hip Muscles",
    "secondaryMuscleGroups": [
      "Quadriceps",
      "Glutes",
      "Hamstrings"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "No Equipment",
    "description": "A side-to-side lunge that strengthens the hip abductors, adductors, glutes, and quads for athletic change of direction.",
    "instructions": [
      "Stand tall with feet together and hands clasped at chest height.",
      "Step wide to your right side, keeping both feet pointing straight ahead.",
      "Sit your hips back and bend your right knee while keeping your left leg completely straight.",
      "Drive firmly off your right foot to return to standing, then repeat on the opposite side."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "8–12 reps/side",
    "suggestedRest": "60 sec",
    "alternatives": [
      "lb_db_lateral_lunge",
      "lb_cossack_squat",
      "lb_band_monster_walk"
    ],
    "pattern": "squat",
    "muscles": "Hip Muscles, Quadriceps, Glutes, Hamstrings",
    "equip": "bodyweight",
    "difficulty": 1,
    "repMin": 8,
    "repMax": 12,
    "timed": false,
    "restSec": 60,
    "mistakes": "Letting the bending knee cave inward or letting the stepping heel lift off the floor.",
    "regression": "Shorter-Range Lateral Squats",
    "progression": "Dumbbell Lateral Lunges",
    "safety": "Keep both feet flat and move smoothly within your comfortable hip range."
  },
  {
    "id": "lb_cossack_squat",
    "name": "Bodyweight Cossack Squats",
    "category": "Lower Body",
    "primaryMuscleGroup": "Hip Muscles",
    "secondaryMuscleGroups": [
      "Quadriceps",
      "Glutes",
      "Hamstrings"
    ],
    "difficultyLevel": "Advanced",
    "equipment": "No Equipment",
    "description": "A deep lateral squat that develops serious inner-thigh mobility, hip strength, and single-leg control.",
    "instructions": [
      "Take a very wide stance with toes angled slightly out and hands extended forward for balance.",
      "Shift your weight smoothly to one side, bending that knee deeply while keeping the working heel flat.",
      "Allow the opposite straight leg’s toes to rotate upward toward the ceiling as you descend.",
      "Drive through your bent leg to rise back to center and transition smoothly to the other side."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "6–10 reps/side",
    "suggestedRest": "60 sec",
    "alternatives": [
      "lb_side_lunge",
      "lb_db_lateral_lunge",
      "lb_db_sumo_squat"
    ],
    "pattern": "squat",
    "muscles": "Hip Muscles, Quadriceps, Glutes, Hamstrings",
    "equip": "bodyweight",
    "difficulty": 3,
    "repMin": 6,
    "repMax": 10,
    "timed": false,
    "restSec": 60,
    "mistakes": "Forcing depth when the working heel lifts or collapsing the chest downward.",
    "regression": "Bodyweight Lateral Lunges",
    "progression": "Hold-Counterweight Cossack Squats",
    "safety": "Only descend as low as you can while keeping your working heel flat and knee pain-free."
  },
  {
    "id": "lb_side_lying_leg_lift",
    "name": "Side-Lying Hip Abduction",
    "category": "Lower Body",
    "primaryMuscleGroup": "Hip Muscles",
    "secondaryMuscleGroups": [
      "Glutes"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "No Equipment",
    "description": "A gentle floor isolation exercise targeting the outer hip muscles (glute medius) for knee and pelvis stability.",
    "instructions": [
      "Lie cleanly on your side with your bottom leg slightly bent for stability and your top leg straight.",
      "Keep your hips stacked vertically (avoid rolling backward) and pull your top toes slightly toward your shin.",
      "Lift your straight top leg smoothly upward about 30–45 degrees, pausing 1 second at the top.",
      "Lower slowly with control without dropping the leg, then switch sides."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "12–16 reps/side",
    "suggestedRest": "45 sec",
    "alternatives": [
      "lb_clamshell",
      "lb_band_monster_walk",
      "lb_band_clamshell"
    ],
    "pattern": "hinge",
    "muscles": "Hip Muscles, Glutes",
    "equip": "bodyweight",
    "difficulty": 1,
    "repMin": 12,
    "repMax": 16,
    "timed": false,
    "restSec": 45,
    "mistakes": "Rolling the top hip backward or swinging the leg high with momentum.",
    "regression": "Bodyweight Clamshells",
    "progression": "Banded Side-Lying Hip Abduction",
    "safety": "Keep the lift controlled and slightly angled back rather than forward."
  },
  {
    "id": "lb_clamshell",
    "name": "Bodyweight Clamshells",
    "category": "Lower Body",
    "primaryMuscleGroup": "Hip Muscles",
    "secondaryMuscleGroups": [
      "Glutes"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "No Equipment",
    "description": "A targeted hip external-rotation drill that strengthens the outer hips and helps prevent knees from caving during squats.",
    "instructions": [
      "Lie on your side with knees bent at roughly 45 degrees, heels together, and hips stacked squarely.",
      "Rest your head comfortably on your bottom arm and brace your core lightly.",
      "Keeping your feet touching, smoothly rotate your top knee open toward the ceiling without letting your pelvis roll back.",
      "Pause 1 second at the top, lower slowly, and repeat both sides evenly."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "14–18 reps/side",
    "suggestedRest": "45 sec",
    "alternatives": [
      "lb_band_clamshell",
      "lb_side_lying_leg_lift",
      "lb_frog_pump"
    ],
    "pattern": "hinge",
    "muscles": "Hip Muscles, Glutes",
    "equip": "bodyweight",
    "difficulty": 1,
    "repMin": 14,
    "repMax": 18,
    "timed": false,
    "restSec": 45,
    "mistakes": "Rolling the top hip backward to make the knee open higher.",
    "regression": "Short-Range Clamshells",
    "progression": "Resistance Band Clamshells",
    "safety": "Place your top hand on your hip bone to feel and prevent any backward rolling."
  },
  {
    "id": "lb_copenhagen_knee",
    "name": "Modified Knee Copenhagen Plank",
    "category": "Lower Body",
    "primaryMuscleGroup": "Hip Muscles",
    "secondaryMuscleGroups": [
      "Obliques",
      "Glutes"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "No Equipment",
    "description": "A youth-safe, short-lever inner-thigh (adductor) stability hold that helps protect against groin strains in sports.",
    "instructions": [
      "Lie on your side near a sturdy low bench or step, placing your bottom elbow directly under your shoulder.",
      "Rest your bent top knee and inner lower thigh squarely on top of the low support.",
      "Lift your hips smoothly off the floor into a straight side-plank line, keeping your bottom knee hovering cleanly beneath.",
      "Hold steadily while breathing calmly, lower with control, and repeat on the other side."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "15–30 sec/side",
    "suggestedRest": "60 sec",
    "alternatives": [
      "lb_cossack_squat",
      "lb_side_lunge",
      "lb_side_lying_leg_lift"
    ],
    "pattern": "hinge",
    "muscles": "Hip Muscles, Obliques, Glutes",
    "equip": "bodyweight",
    "difficulty": 2,
    "repMin": 15,
    "repMax": 30,
    "timed": true,
    "restSec": 60,
    "mistakes": "Letting the hips sag or using a high/unstable support surface.",
    "regression": "Side Plank Hold",
    "progression": "Longer 35-Second Knee Copenhagen Holds",
    "safety": "Use the bent-knee short lever first; stop immediately if you feel groin discomfort."
  },
  {
    "id": "lb_standing_hip_flexor_march",
    "name": "Standing Controlled Hip Flexor March",
    "category": "Lower Body",
    "primaryMuscleGroup": "Hip Muscles",
    "secondaryMuscleGroups": [
      "Quadriceps",
      "Abdominal Muscles"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "No Equipment",
    "description": "An upright single-leg marching drill strengthening the hip flexors and standing-leg hip stability.",
    "instructions": [
      "Stand tall with feet hip-width apart (lightly touch a wall if needed for balance) and brace your core.",
      "Lift one knee smoothly above hip height while pulling the toes slightly upward.",
      "Hold the raised knee completely still for 2 full seconds without leaning backward.",
      "Lower the foot softly to the floor and alternate legs with crisp posture."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "10–14 reps/side",
    "suggestedRest": "45 sec",
    "alternatives": [
      "lb_band_monster_walk",
      "lb_side_lying_leg_lift",
      "bw_rev_lunge"
    ],
    "pattern": "squat",
    "muscles": "Hip Muscles, Quadriceps, Abdominal Muscles",
    "equip": "bodyweight",
    "difficulty": 1,
    "repMin": 10,
    "repMax": 14,
    "timed": false,
    "restSec": 45,
    "mistakes": "Leaning the torso backward or letting the standing hip pop out sideways.",
    "regression": "Wall-Supported March",
    "progression": "Banded Standing Hip Flexor March",
    "safety": "Keep your torso tall and pelvis level throughout every rep."
  },
  {
    "id": "lb_band_monster_walk",
    "name": "Resistance Band Lateral Monster Walks",
    "category": "Lower Body",
    "primaryMuscleGroup": "Hip Muscles",
    "secondaryMuscleGroups": [
      "Glutes",
      "Quadriceps"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "Resistance Bands",
    "description": "A banded sideways walking drill that fires the hip abductors and prepares the lower body for lateral agility.",
    "instructions": [
      "Loop a mini resistance band just above your knees (or around ankles for more tension) and drop into a slight athletic quarter-squat.",
      "Keep your feet pointing straight ahead and tension on the band at all times.",
      "Take controlled sideways steps to the right without dragging your trailing foot or letting your knees cave in.",
      "Complete your steps in one direction, then walk evenly back to the left."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "10–14 steps/side",
    "suggestedRest": "45 sec",
    "alternatives": [
      "lb_band_clamshell",
      "lb_side_lying_leg_lift",
      "lb_side_lunge"
    ],
    "pattern": "hinge",
    "muscles": "Hip Muscles, Glutes, Quadriceps",
    "equip": "bands",
    "difficulty": 1,
    "repMin": 10,
    "repMax": 14,
    "timed": false,
    "restSec": 45,
    "mistakes": "Standing completely upright, turning toes far outward, or swaying the torso side to side.",
    "regression": "Lighter Band Above Knees",
    "progression": "Ankle-Height Monster Walks",
    "safety": "Keep steps crisp and controlled rather than overstriding."
  },
  {
    "id": "lb_band_clamshell",
    "name": "Resistance Band Clamshells",
    "category": "Lower Body",
    "primaryMuscleGroup": "Hip Muscles",
    "secondaryMuscleGroups": [
      "Glutes"
    ],
    "difficultyLevel": "Beginner",
    "equipment": "Resistance Bands",
    "description": "A resisted clamshell variation that adds progressive outer-hip strength for knee tracking and hip stability.",
    "instructions": [
      "Place a mini resistance band just above your knees and lie on your side with knees bent at 45 degrees and heels together.",
      "Stack your hips vertically and brace your core lightly.",
      "Open your top knee smoothly against the band’s resistance while keeping your feet pressed together.",
      "Pause 1 second at the top, lower slowly with control, and repeat evenly on both sides."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "12–16 reps/side",
    "suggestedRest": "45 sec",
    "alternatives": [
      "lb_clamshell",
      "lb_band_monster_walk",
      "lb_band_glute_bridge"
    ],
    "pattern": "hinge",
    "muscles": "Hip Muscles, Glutes",
    "equip": "bands",
    "difficulty": 1,
    "repMin": 12,
    "repMax": 16,
    "timed": false,
    "restSec": 45,
    "mistakes": "Rolling the pelvis backward or letting the band snap the knee shut.",
    "regression": "Bodyweight Clamshells",
    "progression": "Heavier Band Pause Clamshells",
    "safety": "Keep hips stacked straight up and down throughout the set."
  },
  {
    "id": "lb_db_lateral_lunge",
    "name": "Dumbbell Lateral Lunges",
    "category": "Lower Body",
    "primaryMuscleGroup": "Hip Muscles",
    "secondaryMuscleGroups": [
      "Quadriceps",
      "Glutes",
      "Hamstrings"
    ],
    "difficultyLevel": "Intermediate",
    "equipment": "Dumbbells",
    "description": "A loaded side lunge holding dumbbells to build lateral hip strength, adductor resilience, and quad power.",
    "instructions": [
      "Stand tall holding dumbbells at your sides (or one dumbbell at chest height) with feet together.",
      "Step wide to one side with toes pointing straight ahead and sit your hips back into the stepping leg.",
      "Keep the trailing leg straight, chest proud, and stepping knee aligned over your mid-foot.",
      "Drive firmly off your stepping foot back to center and alternate sides."
    ],
    "suggestedSets": "3 sets",
    "suggestedRepsOrDuration": "8–12 reps/side",
    "suggestedRest": "60 sec",
    "alternatives": [
      "lb_side_lunge",
      "lb_cossack_squat",
      "lb_db_sumo_squat"
    ],
    "pattern": "squat",
    "muscles": "Hip Muscles, Quadriceps, Glutes, Hamstrings",
    "equip": "dumbbells",
    "difficulty": 2,
    "repMin": 8,
    "repMax": 12,
    "timed": false,
    "restSec": 60,
    "mistakes": "Rounding the lower back or stepping so wide that control is lost.",
    "regression": "Bodyweight Lateral Lunges",
    "progression": "Pause-Bottom Dumbbell Lateral Lunges",
    "safety": "Start with light dumbbells until lateral hip depth feels smooth and balanced."
  }
];

  const EXERCISE_MAP = Object.fromEntries(EXERCISES.map((ex) => [ex.id, ex]));

  function normalizeList(value) {
    if (!value) return [];
    return (Array.isArray(value) ? value : [value])
      .map((item) => String(item).trim().toLowerCase())
      .filter(Boolean);
  }

  function getById(id) {
    return EXERCISE_MAP[id] || null;
  }

  function getByCategory(category) {
    const target = String(category || '').trim().toLowerCase();
    return EXERCISES.filter((ex) => ex.category.toLowerCase() === target);
  }

  function searchByName(query) {
    const q = String(query || '').trim().toLowerCase();
    if (!q) return EXERCISES.slice();
    return EXERCISES.filter((ex) => ex.name.toLowerCase().includes(q));
  }

  /**
   * Composable exercise filter for future Custom Plan Builder UI.
   * Supports searching by name/description and filtering by category,
   * muscle group (primary or primary+secondary), difficulty, and equipment.
   */
  function filterExercises(criteria) {
    const opts = criteria || {};
    const q = String(opts.query || '').trim().toLowerCase();
    const categories = normalizeList(opts.category);
    const muscles = normalizeList(opts.muscleGroup);
    const includeSecondary = opts.includeSecondary !== false;
    const difficulties = normalizeList(opts.difficulty);
    const equipments = normalizeList(opts.equipment);
    const excludeIds = new Set(Array.isArray(opts.excludeIds) ? opts.excludeIds : []);

    return EXERCISES.filter((ex) => {
      if (excludeIds.has(ex.id)) return false;

      if (q) {
        const nameMatch = ex.name.toLowerCase().includes(q);
        const descMatch = ex.description.toLowerCase().includes(q);
        const muscleMatch = ex.primaryMuscleGroup.toLowerCase().includes(q) ||
          ex.secondaryMuscleGroups.some((m) => m.toLowerCase().includes(q));
        if (!nameMatch && !descMatch && !muscleMatch) return false;
      }

      if (categories.length > 0 && !categories.includes(ex.category.toLowerCase())) {
        return false;
      }

      if (muscles.length > 0) {
        const primaryHit = muscles.includes(ex.primaryMuscleGroup.toLowerCase());
        const secondaryHit = includeSecondary &&
          ex.secondaryMuscleGroups.some((m) => muscles.includes(m.toLowerCase()));
        if (!primaryHit && !secondaryHit) return false;
      }

      if (difficulties.length > 0 && !difficulties.includes(ex.difficultyLevel.toLowerCase())) {
        return false;
      }

      if (equipments.length > 0) {
        const eqLabel = ex.equipment.toLowerCase();
        const eqKey = ex.equip.toLowerCase();
        if (!equipments.includes(eqLabel) && !equipments.includes(eqKey)) {
          return false;
        }
      }

      return true;
    });
  }

  /**
   * Returns biomechanically relevant replacement exercise objects for a given exercise ID.
   * Optional equipment filter narrows suggestions to the user's available kit.
   */
  function getAlternatives(exerciseId, options) {
    const ex = EXERCISE_MAP[exerciseId];
    if (!ex) return [];
    const opts = options || {};
    const allowedEquip = normalizeList(opts.equipment);

    const direct = ex.alternatives
      .map((altId) => EXERCISE_MAP[altId])
      .filter(Boolean);

    const filteredDirect = allowedEquip.length > 0
      ? direct.filter((alt) =>
          allowedEquip.includes(alt.equipment.toLowerCase()) ||
          allowedEquip.includes(alt.equip.toLowerCase())
        )
      : direct;

    if (filteredDirect.length > 0 || opts.strictDirectOnly) {
      return filteredDirect;
    }

    // Fallback: same category + same primary muscle group matching equipment
    return EXERCISES.filter((cand) => {
      if (cand.id === ex.id) return false;
      if (cand.category !== ex.category) return false;
      if (cand.primaryMuscleGroup !== ex.primaryMuscleGroup) return false;
      if (allowedEquip.length > 0) {
        return allowedEquip.includes(cand.equipment.toLowerCase()) ||
          allowedEquip.includes(cand.equip.toLowerCase());
      }
      return true;
    }).slice(0, 5);
  }

  /**
   * Returns a complete view-model object for displaying an exercise's
   * description, step-by-step instructions, training targets, and replacements.
   */
  function getExerciseDetails(exerciseId) {
    const ex = EXERCISE_MAP[exerciseId];
    if (!ex) return null;
    return {
      ...ex,
      resolvedAlternatives: getAlternatives(exerciseId, { strictDirectOnly: true })
    };
  }

  /**
   * Creates a normalized workout-item entry for adding exercises to a custom workout.
   */
  function createWorkoutEntry(exerciseId, overrides) {
    const ex = EXERCISE_MAP[exerciseId];
    if (!ex) return null;
    const custom = overrides || {};
    return {
      exerciseId: ex.id,
      name: ex.name,
      category: ex.category,
      primaryMuscleGroup: ex.primaryMuscleGroup,
      equipment: ex.equipment,
      difficultyLevel: ex.difficultyLevel,
      sets: custom.sets || ex.suggestedSets,
      repsOrDuration: custom.repsOrDuration || ex.suggestedRepsOrDuration,
      rest: custom.rest || ex.suggestedRest,
      timed: Boolean(ex.timed),
      notes: typeof custom.notes === 'string' ? custom.notes : ''
    };
  }

  /**
   * Pure helper to add one or multiple exercises into a single workout array.
   */
  function addExercisesToWorkout(workoutList, exerciseIds, options) {
    const base = Array.isArray(workoutList) ? workoutList.slice() : [];
    const ids = Array.isArray(exerciseIds) ? exerciseIds : [exerciseIds];
    const opts = options || {};
    const allowDuplicates = Boolean(opts.allowDuplicates);
    const existingIds = new Set(base.map((item) => item && item.exerciseId));

    ids.forEach((id) => {
      if (!EXERCISE_MAP[id]) return;
      if (!allowDuplicates && existingIds.has(id)) return;
      const entry = createWorkoutEntry(id, opts.overrides);
      if (entry) {
        base.push(entry);
        existingIds.add(id);
      }
    });

    return base;
  }

  function getStats() {
    const byCategory = {};
    const byPrimaryMuscle = {};
    const byDifficulty = {};
    const byEquipment = {};

    EXERCISES.forEach((ex) => {
      byCategory[ex.category] = (byCategory[ex.category] || 0) + 1;
      byPrimaryMuscle[ex.primaryMuscleGroup] = (byPrimaryMuscle[ex.primaryMuscleGroup] || 0) + 1;
      byDifficulty[ex.difficultyLevel] = (byDifficulty[ex.difficultyLevel] || 0) + 1;
      byEquipment[ex.equipment] = (byEquipment[ex.equipment] || 0) + 1;
    });

    return {
      total: EXERCISES.length,
      byCategory,
      byPrimaryMuscle,
      byDifficulty,
      byEquipment
    };
  }

  global.BAREFORM_EXERCISE_DB = Object.freeze({
    VERSION: '1.0.0',
    CATEGORIES,
    MUSCLE_GROUPS,
    DIFFICULTY_LEVELS,
    EQUIPMENT_OPTIONS,
    EXERCISES,
    EXERCISE_MAP,
    getById,
    getByCategory,
    searchByName,
    filterExercises,
    getAlternatives,
    getExerciseDetails,
    createWorkoutEntry,
    addExercisesToWorkout,
    getStats
  });
})(typeof window !== 'undefined' ? window : globalThis);
