# gymkind: first version design

Status: approved by Mateo on 2027-01-01. Items marked **(my call)** were chosen by Claude and can be changed.

## Why

Mateo wants his mom to train freely without depending on gym instructors. She knows her muscles but not which exercises or machines train them. Other people of any age with no training knowledge are in the same position.

**Success:** she finishes a whole workout at the gym without asking anyone for help.

**Failure, even if everything works:** she still can't tell which machine to use, or a screen makes her choose between things she doesn't understand.

## What it does

1. **Choose.** Pick an area (piernas, torso, core), each listing its muscles. That is the only choice before the workout (Mateo's decision).
2. **See the plan.** The five exercises in order, each with the muscle it works.
3. **Do each exercise.** Everything is on one scrolling screen (mockup option A), in this order:
   - progress bar, exercise name, muscle worked
   - how to recognize the machine or equipment
   - video
   - current set and repetitions or seconds
   - setup steps and how to choose the weight
   - movement steps and one mistake to avoid
   - fixed at the bottom: "Serie terminada" and "Cambiar ejercicio"
4. **Rest.** A countdown between sets and between exercises, showing what comes next, with a button to skip it.
5. **Cardio**, at the end of every workout **(my call)**: one last screen for a 30 to 60 minute inclined walk on the treadmill, with "Terminé" and "Saltar" buttons. It explains how to set the incline and speed, and says to start at 30 minutes with a gentle incline and build up over the weeks **(my call)**.
6. **Finish.** A short summary and a suggestion to rest that area and train another one next time.

"Cambiar ejercicio" replaces the exercise with its one alternative; pressing it again goes back. Changing exercise restarts that exercise's sets **(my call)**.

## Language

- Neutral Spanish, using *tú* **(my call)**. Short sentences and no unexplained gym jargon.
- Machines keep the name printed on them in most gyms, as the main title, in plain Spanish: **Prensa de piernas**. This is how users learn the names.
- Free-weight and floor exercises use their Spanish name.
- No language switcher.

## Routines

Each area has one routine of five exercises:

- **Sets and repetitions:** 3 x 12 (Mateo's decision)
- **Timed holds:** 3 x 30 s **(my call)**
- **Rest:** 90 s **(my call)**
- **Cardio at the end:** 30 min inclined treadmill walk (Mateo's decision), can be skipped **(my call)**

One-sided exercises are done on both sides before the set counts as finished.

Numbers after "wger" are exercise IDs in wger's API. "YouTube" means a clip still has to be chosen.

### Piernas

| Exercise | Muscle | Video | Alternative |
|---|---|---|---|
| Leg Press (seated version) | whole leg | wger 371, clip `ead7ed04` | Goblet squat with dumbbell, YouTube |
| Leg Extension | front of thigh | YouTube | Dumbbell lunge, wger 205 |
| Romanian deadlift, light bar | back of thigh | wger 507 | Lying Leg Curl, wger 365 |
| Hip Abductor | outer hip, glutes | wger 1748 | Side-lying leg raise, YouTube |
| Standing Calf Raise | calves | wger 622 | Seated Calf Raise, wger 590 |

### Torso

| Exercise | Muscle | Video | Alternative |
|---|---|---|---|
| Dumbbell bench press | chest | wger 75 | Chest Press machine, wger 379 |
| Seated cable row | back | wger 1117 | One-arm dumbbell row, wger 81 |
| Dumbbell shoulder press | shoulders | wger 567 | Shoulder Press machine, wger 543 |
| Dumbbell biceps curl | biceps | wger 92 | Cable curl, wger 95 |
| Triceps pushdown | triceps | wger 659 | Dumbbell triceps extension, wger 211 |

### Core

wger has no videos in its abs category, so all of these use YouTube.

| Exercise | Muscle | Measure | Alternative |
|---|---|---|---|
| Plank | abs | timed | Plank on knees |
| Dead bug | deep abs | repetitions per side | Dead bug moving only the legs |
| Pallof press (pulley) | abs, sides | repetitions per side | Bird dog |
| Side plank, knees down | sides | timed per side | Standing hold with one dumbbell |
| Glute bridge | glutes, lower back | repetitions | Glute bridge with a smaller range |

## Videos

- **wger:** choose one clip per exercise by watching it, matching the equipment in the text. Save a small copy in the project, without sound (the 8.2 MB test clip became 0.5 MB at 720 px wide). Clips play silently on a loop.
- **Credits:** the wger clips are CC BY-SA 4.0. Show the author beside each clip. A "Créditos" page lists author, source, license link and the changes made (smaller, sound removed). The copies stay under the same license.
- **YouTube:** embed with the official player, never download. Load it only after a tap. Prefer short, clear clips in Spanish from a trainer or physiotherapist, and check that embedding is allowed.
- If a video doesn't load, the written steps must be enough to do the exercise.

## Safety

- A one-time note before the first workout: consult a doctor first if you have an injury, a heart condition or are pregnant; stop if you feel sharp pain, chest pain or dizziness.
- Weight advice: start light; if you finish 12 and could easily do more, add a little next set; if you can't reach 12 with good form, use less.
- **Before sharing publicly, a qualified trainer reviews every routine and text.** Mateo arranges this.

## Technical choices

- React with Vite, plain JavaScript (Mateo asked for JavaScript throughout; React was Claude's suggestion). No server, accounts or database.
- Routines and texts live in one JavaScript data file.
- Progress is saved on the phone (`localStorage`): area, exercise, set, swaps and rest end time. Reopening offers to continue; progress older than 12 hours is dropped **(my call)**.
- The rest countdown is calculated from its end time, so it stays right when the phone locks. Ask the phone to keep the screen on during a workout where supported.
- Designed for phones from 360 px wide. Large text, strong contrast, big buttons, labels for screen readers, and respect for reduced motion.
- Look: the mockup's direction, with weight-plate colors for areas (blue legs, red torso, yellow core) and the Atkinson Hyperlegible font, hosted in the project.

## Checks

- Automatic: every routine has five complete exercises with an alternative, a video and, for wger clips, a credit; moving through sets, rest, swaps, cardio and finish works for every area; saved progress restores correctly.
- By hand: a full workout on a phone-sized screen for each area.
- The real test: Mateo's mom does one workout with it.

## Not in this version

Training goals, workout history, accounts, custom routines, a full exercise library, other languages, offline use, and photos of a specific gym.

## Left to the builder

Exact Spanish wording, clip selection under the rules above, and file layout. Where to host the site is decided later; any static host works.
