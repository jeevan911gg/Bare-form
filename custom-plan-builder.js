/**
 * BareForm 90 v2.5 — Custom Weekly Plan Builder & Template Library
 * ================================================================
 * - 100% independent of the original Plan Builder
 * - Uses window.BAREFORM_EXERCISE_DB (125 exercises, strictly 2 categories: Upper Body & Lower Body)
 * - Supports 1–7 workout days/week, independent Mon–Sun workout/rest toggles, freeform custom workout names
 * - Full exercise picker (search, category, primary muscle, difficulty, equipment, multi-select, details)
 * - Full workout configuration (sets, reps/duration, rest seconds, reorder, replace, remove)
 * - 7-day weekly preview before saving
 * - Full Template Library (save multiple plans, preview, rename, duplicate, edit, delete, activate)
 * - Backward-compatible persistence inside bareform90_state_v2 without ever erasing history/streaks
 */
(function (global) {
  'use strict';

  const DAY_SHORT = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const DAY_FULL = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  function uid(prefix) {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function clamp(val, min, max, fallback) {
    const n = Number(val);
    if (!Number.isFinite(n)) return fallback;
    return Math.max(min, Math.min(max, Math.round(n)));
  }

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function parseRepBounds(str, fallbackMin, fallbackMax) {
    const text = String(str || '').trim();
    const nums = text.match(/\d+/g);
    if (!nums || nums.length === 0) {
      return { min: fallbackMin || 8, max: fallbackMax || 12 };
    }
    if (nums.length === 1) {
      const v = clamp(nums[0], 1, 300, fallbackMax || 12);
      return { min: v, max: v };
    }
    const a = clamp(nums[0], 1, 300, fallbackMin || 8);
    const b = clamp(nums[1], 1, 300, fallbackMax || 12);
    return { min: Math.min(a, b), max: Math.max(a, b) };
  }

  function createEmptyDraft(name) {
    return {
      id: null, // null = unsaved new template
      name: name || '',
      days: DAY_FULL.map((_, idx) => ({
        dayIdx: idx,
        isRest: idx >= 4, // default 4 workout days (Mon–Thu), user can pick 1–7 or toggle any day freely
        workoutName: idx < 4 ? `Workout ${idx + 1}` : '',
        exercises: []
      }))
    };
  }

  function sanitizeExerciseItem(raw, exerciseMap) {
    if (!raw || typeof raw !== 'object') return null;
    const exId = String(raw.exerciseId || '');
    const ex = exerciseMap[exId];
    if (!ex) return null;
    const mode = raw.mode === 'duration' || (raw.mode !== 'reps' && ex.timed) ? 'duration' : 'reps';
    const defaultTarget = ex.timed ? `${ex.repMin}–${ex.repMax}` : `${ex.repMin}–${ex.repMax}`;
    const repsOrDuration = String(raw.repsOrDuration || defaultTarget).trim().slice(0, 24) || defaultTarget;
    return {
      uid: String(raw.uid || uid('exitem')).slice(0, 40),
      exerciseId: exId,
      sets: clamp(raw.sets, 1, 12, 3),
      mode,
      repsOrDuration,
      restSec: clamp(raw.restSec, 15, 300, ex.restSec || 60)
    };
  }

  function sanitizeTemplate(raw, exerciseMap) {
    if (!raw || typeof raw !== 'object') return null;
    const name = String(raw.name || 'Custom Weekly Plan').trim().slice(0, 60) || 'Custom Weekly Plan';
    const rawDays = Array.isArray(raw.days) && raw.days.length === 7 ? raw.days : [];
    const days = DAY_FULL.map((_, idx) => {
      const d = rawDays[idx] && typeof rawDays[idx] === 'object' ? rawDays[idx] : {};
      const isRest = Boolean(d.isRest);
      const exercises = Array.isArray(d.exercises)
        ? d.exercises.slice(0, 25).map((item) => sanitizeExerciseItem(item, exerciseMap)).filter(Boolean)
        : [];
      return {
        dayIdx: idx,
        isRest,
        workoutName: String(d.workoutName || '').trim().slice(0, 60),
        exercises
      };
    });
    return {
      id: String(raw.id || uid('tpl')).slice(0, 50),
      name,
      createdAt: String(raw.createdAt || new Date().toISOString()).slice(0, 40),
      updatedAt: String(raw.updatedAt || new Date().toISOString()).slice(0, 40),
      days
    };
  }

  function sanitizeTemplatesList(rawList, exerciseMap) {
    if (!Array.isArray(rawList)) return [];
    const seen = new Set();
    const out = [];
    rawList.slice(0, 50).forEach((item) => {
      const clean = sanitizeTemplate(item, exerciseMap);
      if (clean && !seen.has(clean.id)) {
        seen.add(clean.id);
        out.push(clean);
      }
    });
    return out;
  }

  function estimateDayDurationMin(day) {
    if (!day || day.isRest || !day.exercises || day.exercises.length === 0) return 15;
    let totalSec = 240; // 4 min warm-up
    day.exercises.forEach((item) => {
      const sets = Number(item.sets) || 3;
      const rest = Number(item.restSec) || 60;
      const workPerSet = item.mode === 'duration' ? 45 : 40;
      totalSec += sets * (workPerSet + rest);
    });
    return Math.max(10, Math.round(totalSec / 60));
  }

  function chooseWarmupForExercises(exercises, warmups) {
    if (!exercises || exercises.length === 0) return warmups.full;
    let upper = 0;
    let lower = 0;
    exercises.forEach((ex) => {
      if (ex.category === 'Upper Body') upper++;
      else if (ex.category === 'Lower Body') lower++;
    });
    if (upper > 0 && lower === 0) return warmups.upper || warmups.full;
    if (lower > 0 && upper === 0) return warmups.lower || warmups.full;
    return warmups.full;
  }

  /**
   * Compiles an activated Custom Weekly Plan Template into BareForm 90's
   * standard 7-day weekly plan array so Today, Workout, Schedule, Progress,
   * and 90-day streak work seamlessly and repeat every week.
   */
  function compileTemplateToWeeklyPlan(template, ctx) {
    const { exerciseMap, progressionState, swappedExercises, warmups } = ctx;
    return template.days.map((day, idx) => {
      const hasExercises = Array.isArray(day.exercises) && day.exercises.length > 0;
      if (day.isRest || !hasExercises) {
        return {
          dayIdx: idx,
          dayShort: DAY_SHORT[idx],
          dayFull: DAY_FULL[idx],
          focus: 'rest',
          isRest: true,
          isCustomPlan: true,
          customTemplateId: template.id,
          customTemplateName: template.name,
          short: 'Rest',
          title: day.isRest ? 'Active Recovery & Mobility' : (day.workoutName || 'Rest Day (No Exercises)'),
          duration: 15,
          exercises: [],
          warmup: [],
          recoveryNotes: [
            '10–20 min easy walk or gentle joint mobility flow',
            'Stay hydrated and eat balanced, protein-rich meals to rebuild muscle',
            'Aim for 7–9 hours of quality sleep — growth happens during recovery'
          ]
        };
      }

      const workoutTitle = (day.workoutName || '').trim() || `Workout ${idx + 1}`;
      const shortTitle = workoutTitle.length > 18 ? workoutTitle.slice(0, 17).trim() + '…' : workoutTitle;

      const compiledExercises = day.exercises.map((item, slotIdx) => {
        const swapKey = `custom:${template.id}:${idx}-${slotIdx}`;
        const swappedId = swappedExercises && swappedExercises[swapKey];
        const baseEx = (swappedId && exerciseMap[swappedId]) || exerciseMap[item.exerciseId];
        if (!baseEx) return null;

        const prog = (progressionState && progressionState[baseEx.id]) || { goodCount: 0, repBonus: 0, readyToProgress: false };
        const repBonus = prog.repBonus || 0;
        const timed = item.mode === 'duration';
        const bounds = parseRepBounds(item.repsOrDuration, baseEx.repMin, baseEx.repMax);
        const repMin = bounds.min + repBonus;
        const repMax = bounds.max + repBonus;
        const targetText = repMin === repMax
          ? (timed ? `${repMax}s` : `${repMax}`)
          : (timed ? `${repMin}–${repMax}s` : `${repMin}–${repMax}`);

        return {
          ...baseEx,
          slotIdx,
          customItemUid: item.uid,
          customSwapKey: swapKey,
          sets: clamp(item.sets, 1, 12, 3),
          timed,
          repMin,
          repMax,
          targetText,
          restSec: clamp(item.restSec, 15, 300, baseEx.restSec || 60),
          readyToProgress: Boolean(prog.readyToProgress)
        };
      }).filter(Boolean);

      return {
        dayIdx: idx,
        dayShort: DAY_SHORT[idx],
        dayFull: DAY_FULL[idx],
        focus: 'custom',
        isRest: false,
        isCustomPlan: true,
        customTemplateId: template.id,
        customTemplateName: template.name,
        short: shortTitle,
        title: workoutTitle,
        duration: estimateDayDurationMin(day),
        exercises: compiledExercises,
        warmup: chooseWarmupForExercises(compiledExercises, warmups)
      };
    });
  }

  // ============================================================
  // UI CONTROLLER FOR CUSTOM WEEKLY PLAN BUILDER
  // ============================================================
  function createController(host) {
    const db = global.BAREFORM_EXERCISE_DB;
    const ui = {
      subTab: 'library', // 'library' | 'editor'
      selectedDayIdx: 0,
      draft: createEmptyDraft(''),
      picker: {
        query: '',
        category: 'All', // 'All' | 'Upper Body' | 'Lower Body'
        muscleGroup: 'All',
        difficulty: 'All',
        equipment: 'All',
        selectedIds: new Set()
      }
    };

    function getWorkoutDayCount(days) {
      return days.filter((d) => !d.isRest).length;
    }

    function applyWorkoutDayCount(count) {
      const target = clamp(count, 1, 7, 4);
      const currentWorkoutIndices = ui.draft.days
        .filter((d) => !d.isRest)
        .map((d) => d.dayIdx);

      if (currentWorkoutIndices.length === target) return;

      if (currentWorkoutIndices.length < target) {
        // Turn on rest days cleanly until count matches target
        let needed = target - currentWorkoutIndices.length;
        for (let i = 0; i < 7 && needed > 0; i++) {
          if (ui.draft.days[i].isRest) {
            ui.draft.days[i].isRest = false;
            if (!ui.draft.days[i].workoutName.trim()) {
              ui.draft.days[i].workoutName = `Workout ${i + 1}`;
            }
            needed--;
          }
        }
      } else {
        // Turn off trailing workout days (preferring days without exercises first)
        let toRemove = currentWorkoutIndices.length - target;
        const candidates = ui.draft.days
          .filter((d) => !d.isRest)
          .sort((a, b) => {
            if (a.exercises.length !== b.exercises.length) return a.exercises.length - b.exercises.length;
            return b.dayIdx - a.dayIdx;
          });
        for (let i = 0; i < candidates.length && toRemove > 0; i++) {
          candidates[i].isRest = true;
          toRemove--;
        }
      }

      // Ensure selectedDayIdx points to a workout day if possible
      if (ui.draft.days[ui.selectedDayIdx] && ui.draft.days[ui.selectedDayIdx].isRest) {
        const firstActive = ui.draft.days.find((d) => !d.isRest);
        if (firstActive) ui.selectedDayIdx = firstActive.dayIdx;
      }
    }

    function openNewDraft() {
      ui.draft = createEmptyDraft('');
      ui.selectedDayIdx = 0;
      ui.subTab = 'editor';
      host.render();
    }

    function openEditTemplate(templateId) {
      const state = host.getState();
      const tpl = state.customTemplates.find((t) => t.id === templateId);
      if (!tpl) return;
      ui.draft = deepClone(tpl);
      const firstWorkout = ui.draft.days.find((d) => !d.isRest);
      ui.selectedDayIdx = firstWorkout ? firstWorkout.dayIdx : 0;
      ui.subTab = 'editor';
      host.render();
    }

    function validateDraftForSave() {
      const name = String(ui.draft.name || '').trim();
      if (!name) {
        host.showToast('Please enter a name for your weekly plan template.', true);
        return false;
      }
      const workoutDays = ui.draft.days.filter((d) => !d.isRest);
      if (workoutDays.length === 0) {
        host.showToast('Select at least 1 workout day per week.', true);
        return false;
      }
      const emptyDays = workoutDays.filter((d) => !d.exercises || d.exercises.length === 0);
      if (emptyDays.length > 0) {
        const dayNames = emptyDays.map((d) => DAY_SHORT[d.dayIdx]).join(', ');
        host.showToast(`Add at least 1 exercise to: ${dayNames} (or mark as Rest).`, true);
        return false;
      }
      return true;
    }

    function saveDraft(activateAfterSave) {
      if (!validateDraftForSave()) return null;
      const state = host.getState();
      const now = new Date().toISOString();
      const cleanName = String(ui.draft.name).trim().slice(0, 60);

      const normalizedDays = ui.draft.days.map((d, idx) => ({
        dayIdx: idx,
        isRest: Boolean(d.isRest),
        workoutName: d.isRest ? '' : (String(d.workoutName || '').trim().slice(0, 60) || `Workout ${idx + 1}`),
        exercises: d.isRest ? [] : d.exercises.map((item) => ({
          uid: item.uid || uid('exitem'),
          exerciseId: item.exerciseId,
          sets: clamp(item.sets, 1, 12, 3),
          mode: item.mode === 'duration' ? 'duration' : 'reps',
          repsOrDuration: String(item.repsOrDuration || '10–12').trim().slice(0, 24),
          restSec: clamp(item.restSec, 15, 300, 60)
        }))
      }));

      let savedTemplate = null;
      if (ui.draft.id) {
        const existingIdx = state.customTemplates.findIndex((t) => t.id === ui.draft.id);
        if (existingIdx !== -1) {
          savedTemplate = {
            ...state.customTemplates[existingIdx],
            name: cleanName,
            updatedAt: now,
            days: normalizedDays
          };
          state.customTemplates[existingIdx] = savedTemplate;
        }
      }

      if (!savedTemplate) {
        savedTemplate = {
          id: uid('tpl'),
          name: cleanName,
          createdAt: now,
          updatedAt: now,
          days: normalizedDays
        };
        state.customTemplates.unshift(savedTemplate);
      }

      ui.draft = deepClone(savedTemplate);

      if (activateAfterSave) {
        state.activePlanSource = 'custom';
        state.activeCustomTemplateId = savedTemplate.id;
      }

      host.saveState();
      ui.subTab = 'library';
      host.showToast(
        activateAfterSave
          ? `"${savedTemplate.name}" saved and activated for your 90-day plan!`
          : `"${savedTemplate.name}" saved to Template Library!`
      );
      host.render();
      return savedTemplate;
    }

    function activateTemplate(templateId) {
      const state = host.getState();
      const tpl = state.customTemplates.find((t) => t.id === templateId);
      if (!tpl) return;
      state.activePlanSource = 'custom';
      state.activeCustomTemplateId = tpl.id;
      host.saveState();
      host.showToast(`Activated "${tpl.name}" — repeats weekly with all history preserved!`);
      host.render();
    }

    function deactivateCustomPlan() {
      const state = host.getState();
      state.activePlanSource = 'default';
      state.activeCustomTemplateId = null;
      host.saveState();
      host.showToast('Switched back to Standard Plan Builder (all history & streaks preserved).');
      host.render();
    }

    function duplicateTemplate(templateId) {
      const state = host.getState();
      const tpl = state.customTemplates.find((t) => t.id === templateId);
      if (!tpl) return;
      const now = new Date().toISOString();
      const copy = deepClone(tpl);
      copy.id = uid('tpl');
      copy.name = `${tpl.name} (Copy)`.slice(0, 60);
      copy.createdAt = now;
      copy.updatedAt = now;
      copy.days.forEach((d) => {
        d.exercises.forEach((ex) => { ex.uid = uid('exitem'); });
      });
      state.customTemplates.unshift(copy);
      host.saveState();
      host.showToast(`Duplicated as "${copy.name}".`);
      host.render();
    }

    function openRenameModal(templateId) {
      const state = host.getState();
      const tpl = state.customTemplates.find((t) => t.id === templateId);
      if (!tpl) return;
      const esc = host.escapeHtml;
      host.openModal(`
        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="text-lg font-bold text-white">Rename Weekly Template</h3>
            <button data-close-modal class="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"><i data-lucide="x" class="w-4 h-4"></i></button>
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-300 mb-1.5">Template Name</label>
            <input id="rename-template-input" type="text" maxlength="60" value="${esc(tpl.name)}" class="w-full bg-slate-900 border border-slate-700 focus:border-emerald-500 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-white outline-none" />
          </div>
          <div class="flex gap-2 justify-end pt-1">
            <button data-close-modal class="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300">Cancel</button>
            <button id="confirm-rename-template-btn" class="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold">Save Name</button>
          </div>
        </div>
      `, (box) => {
        box.querySelectorAll('[data-close-modal]').forEach((b) => b.addEventListener('click', host.closeModal));
        const input = box.querySelector('#rename-template-input');
        const btn = box.querySelector('#confirm-rename-template-btn');
        if (input) {
          input.focus();
          input.select();
        }
        const commit = () => {
          const nextName = String(input ? input.value : '').trim().slice(0, 60);
          if (!nextName) {
            host.showToast('Template name cannot be empty.', true);
            return;
          }
          tpl.name = nextName;
          tpl.updatedAt = new Date().toISOString();
          if (ui.draft.id === tpl.id) ui.draft.name = nextName;
          host.saveState();
          host.closeModal();
          host.showToast(`Renamed to "${nextName}".`);
          host.render();
        };
        if (btn) btn.addEventListener('click', commit);
        if (input) input.addEventListener('keydown', (e) => { if (e.key === 'Enter') commit(); });
      });
    }

    function openDeleteModal(templateId) {
      const state = host.getState();
      const tpl = state.customTemplates.find((t) => t.id === templateId);
      if (!tpl) return;
      const esc = host.escapeHtml;
      const isActive = state.activePlanSource === 'custom' && state.activeCustomTemplateId === tpl.id;
      host.openModal(`
        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="text-lg font-bold text-white">Delete Template?</h3>
            <button data-close-modal class="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"><i data-lucide="x" class="w-4 h-4"></i></button>
          </div>
          <p class="text-sm text-slate-300">
            Are you sure you want to delete <strong class="text-white">${esc(tpl.name)}</strong>?
            ${isActive ? ' This template is currently active — deleting it will switch you back to the Standard Plan Builder.' : ''}
          </p>
          <p class="text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 rounded-xl p-3">
            Your completed workouts, 90-day progress, streaks, and daily logs will NOT be affected.
          </p>
          <div class="flex gap-2 justify-end pt-1">
            <button data-close-modal class="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300">Cancel</button>
            <button id="confirm-delete-template-btn" class="px-4 py-2 rounded-xl bg-rose-500 hover:bg-rose-400 text-white text-xs font-extrabold">Delete Template</button>
          </div>
        </div>
      `, (box) => {
        box.querySelectorAll('[data-close-modal]').forEach((b) => b.addEventListener('click', host.closeModal));
        const btn = box.querySelector('#confirm-delete-template-btn');
        if (btn) {
          btn.addEventListener('click', () => {
            state.customTemplates = state.customTemplates.filter((t) => t.id !== templateId);
            if (state.activeCustomTemplateId === templateId) {
              state.activeCustomTemplateId = null;
              state.activePlanSource = 'default';
            }
            if (ui.draft.id === templateId) {
              ui.draft = createEmptyDraft('');
            }
            host.saveState();
            host.closeModal();
            host.showToast(`Deleted "${tpl.name}".`);
            host.render();
          });
        }
      });
    }

    function openExerciseDetailModal(exerciseId, onReturn) {
      const details = db.getExerciseDetails(exerciseId);
      if (!details) return;
      const esc = host.escapeHtml;
      host.openModal(`
        <div class="space-y-4">
          <div class="flex items-start justify-between gap-3">
            <div>
              <div class="flex flex-wrap items-center gap-1.5 mb-1">
                <span class="px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase ${details.category === 'Upper Body' ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30' : 'bg-sky-500/15 text-sky-300 border border-sky-500/30'}">${esc(details.category)}</span>
                <span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-800 text-slate-300 border border-slate-700">${esc(details.difficultyLevel)}</span>
                ${host.getEquipBadge(details.equip)}
              </div>
              <h3 class="text-lg font-extrabold text-white">${esc(details.name)}</h3>
              <p class="text-xs text-slate-400 mt-0.5">Primary: <span class="text-slate-200 font-semibold">${esc(details.primaryMuscleGroup)}</span> · Secondary: ${esc(details.secondaryMuscleGroups.join(', '))}</p>
            </div>
            <button data-close-detail class="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 shrink-0"><i data-lucide="x" class="w-4 h-4"></i></button>
          </div>

          <p class="text-xs text-slate-200 leading-relaxed bg-slate-900/80 border border-slate-800 rounded-xl p-3">${esc(details.description)}</p>

          <div class="grid grid-cols-3 gap-2 text-center">
            <div class="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
              <div class="text-[10px] uppercase text-slate-400 font-bold">Suggested Sets</div>
              <div class="text-xs font-extrabold text-emerald-400 mt-0.5">${esc(details.suggestedSets)}</div>
            </div>
            <div class="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
              <div class="text-[10px] uppercase text-slate-400 font-bold">Reps / Time</div>
              <div class="text-xs font-extrabold text-white mt-0.5">${esc(details.suggestedRepsOrDuration)}</div>
            </div>
            <div class="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
              <div class="text-[10px] uppercase text-slate-400 font-bold">Rest</div>
              <div class="text-xs font-extrabold text-sky-400 mt-0.5">${esc(details.suggestedRest)}</div>
            </div>
          </div>

          <div class="space-y-1.5">
            <h4 class="text-xs font-extrabold uppercase tracking-wider text-emerald-400">Step-by-Step Instructions</h4>
            <ol class="list-decimal list-inside space-y-1.5 text-xs text-slate-200 bg-slate-900/70 border border-slate-800 rounded-xl p-3.5">
              ${details.instructions.map((step) => `<li class="leading-relaxed">${esc(step)}</li>`).join('')}
            </ol>
          </div>

          ${details.safety ? `
            <div class="text-xs text-amber-200 bg-amber-500/10 border border-amber-500/25 rounded-xl p-3">
              <strong class="text-amber-300">Safety &amp; Form Note:</strong> ${esc(details.safety)}
            </div>
          ` : ''}

          ${details.resolvedAlternatives && details.resolvedAlternatives.length > 0 ? `
            <div class="space-y-1.5">
              <h4 class="text-xs font-extrabold uppercase tracking-wider text-slate-400">Relevant Alternatives</h4>
              <div class="flex flex-wrap gap-1.5">
                ${details.resolvedAlternatives.map((alt) => `
                  <button data-view-alt="${esc(alt.id)}" class="px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 transition">
                    ${esc(alt.name)}
                  </button>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <div class="flex justify-end pt-1">
            <button data-close-detail class="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold">
              ${onReturn ? 'Back to Picker' : 'Close'}
            </button>
          </div>
        </div>
      `, (box) => {
        box.querySelectorAll('[data-close-detail]').forEach((b) => {
          b.addEventListener('click', () => {
            if (typeof onReturn === 'function') onReturn();
            else host.closeModal();
          });
        });
        box.querySelectorAll('[data-view-alt]').forEach((b) => {
          b.addEventListener('click', () => {
            openExerciseDetailModal(b.getAttribute('data-view-alt'), onReturn);
          });
        });
      });
    }

    function openExercisePickerModal(dayIdx, replaceItemUid) {
      const day = ui.draft.days[dayIdx];
      if (!day) return;
      const isReplace = Boolean(replaceItemUid);
      const replaceTarget = isReplace ? day.exercises.find((item) => item.uid === replaceItemUid) : null;
      const replaceBaseEx = replaceTarget ? db.getById(replaceTarget.exerciseId) : null;

      if (!isReplace) {
        ui.picker.selectedIds = new Set();
      }

      const renderPickerBody = () => {
        const esc = host.escapeHtml;
        const p = ui.picker;

        const muscleOptions = p.category === 'Upper Body'
          ? db.MUSCLE_GROUPS['Upper Body']
          : p.category === 'Lower Body'
            ? db.MUSCLE_GROUPS['Lower Body']
            : [...db.MUSCLE_GROUPS['Upper Body'], ...db.MUSCLE_GROUPS['Lower Body']];

        if (p.muscleGroup !== 'All' && !muscleOptions.includes(p.muscleGroup)) {
          p.muscleGroup = 'All';
        }

        const filtered = db.filterExercises({
          query: p.query,
          category: p.category === 'All' ? null : p.category,
          muscleGroup: p.muscleGroup === 'All' ? null : p.muscleGroup,
          includeSecondary: false,
          difficulty: p.difficulty === 'All' ? null : p.difficulty,
          equipment: p.equipment === 'All' ? null : p.equipment,
          excludeIds: replaceBaseEx ? [replaceBaseEx.id] : []
        });

        const recommendedAlts = isReplace && replaceBaseEx
          ? db.getAlternatives(replaceBaseEx.id)
          : [];

        const existingIdsInDay = new Set(day.exercises.map((item) => item.exerciseId));

        host.openModal(`
          <div class="space-y-3.5">
            <div class="flex items-start justify-between gap-2">
              <div>
                <h3 class="text-lg font-extrabold text-white">
                  ${isReplace ? `Replace ${esc(replaceBaseEx ? replaceBaseEx.name : 'Exercise')}` : `Add Exercises — ${esc(DAY_FULL[dayIdx])}`}
                </h3>
                <p class="text-xs text-slate-400">
                  ${isReplace
                    ? 'Pick a biomechanically matched alternative or browse all 125 exercises.'
                    : `Select multiple exercises from the 125-exercise library for "${esc(day.workoutName || DAY_FULL[dayIdx])}".`}
                </p>
              </div>
              <button data-close-modal class="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 shrink-0"><i data-lucide="x" class="w-4 h-4"></i></button>
            </div>

            <!-- Category Pills (Strictly Upper Body & Lower Body ONLY) -->
            <div class="grid grid-cols-3 gap-1.5 bg-slate-900/90 p-1 rounded-xl border border-slate-800">
              ${['All', 'Upper Body', 'Lower Body'].map((cat) => `
                <button type="button" data-picker-cat="${esc(cat)}" class="py-2 px-2 rounded-lg text-xs font-extrabold transition ${p.category === cat ? 'bg-emerald-500 text-slate-950' : 'text-slate-300 hover:bg-slate-800'}">
                  ${cat === 'All' ? 'All (125)' : cat === 'Upper Body' ? 'Upper Body (65)' : 'Lower Body (60)'}
                </button>
              `).join('')}
            </div>

            <!-- Search & Filters -->
            <div class="space-y-2">
              <div class="relative">
                <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"></i>
                <input id="picker-search-input" type="text" value="${esc(p.query)}" placeholder="Search exercise by name or muscle..." class="w-full bg-slate-900 border border-slate-700 focus:border-emerald-500 rounded-xl pl-9 pr-3 py-2 text-xs font-medium text-white outline-none" />
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <select id="picker-muscle-select" aria-label="Filter by primary muscle group" class="bg-slate-900 border border-slate-700 rounded-xl px-2.5 py-2 text-xs font-semibold text-slate-200">
                  <option value="All">All Muscle Groups</option>
                  ${muscleOptions.map((m) => `<option value="${esc(m)}" ${p.muscleGroup === m ? 'selected' : ''}>${esc(m)}</option>`).join('')}
                </select>
                <select id="picker-diff-select" aria-label="Filter by difficulty" class="bg-slate-900 border border-slate-700 rounded-xl px-2.5 py-2 text-xs font-semibold text-slate-200">
                  <option value="All">All Difficulties</option>
                  ${db.DIFFICULTY_LEVELS.map((d) => `<option value="${esc(d)}" ${p.difficulty === d ? 'selected' : ''}>${esc(d)}</option>`).join('')}
                </select>
                <select id="picker-equip-select" aria-label="Filter by equipment" class="bg-slate-900 border border-slate-700 rounded-xl px-2.5 py-2 text-xs font-semibold text-slate-200">
                  <option value="All">All Equipment</option>
                  ${db.EQUIPMENT_OPTIONS.map((eq) => `<option value="${esc(eq)}" ${p.equipment === eq ? 'selected' : ''}>${esc(eq)}</option>`).join('')}
                </select>
              </div>
            </div>

            ${isReplace && recommendedAlts.length > 0 && !p.query ? `
              <div class="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 space-y-2">
                <div class="text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">Recommended Alternatives (${recommendedAlts.length})</div>
                <div class="space-y-1.5">
                  ${recommendedAlts.map((alt) => `
                    <div class="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-950/80 border border-slate-800">
                      <div class="min-w-0">
                        <div class="text-xs font-bold text-white truncate">${esc(alt.name)}</div>
                        <div class="text-[11px] text-slate-400">${esc(alt.primaryMuscleGroup)} · ${esc(alt.difficultyLevel)} · ${esc(alt.equipment)}</div>
                      </div>
                      <div class="flex items-center gap-1.5 shrink-0">
                        <button type="button" data-picker-detail="${esc(alt.id)}" class="px-2 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-bold text-slate-200">Info</button>
                        <button type="button" data-picker-replace="${esc(alt.id)}" class="px-2.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-[11px] font-extrabold">Use</button>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            <div class="flex items-center justify-between text-[11px] text-slate-400">
              <span>Showing <strong class="text-white">${filtered.length}</strong> exercises</span>
              ${(p.query || p.category !== 'All' || p.muscleGroup !== 'All' || p.difficulty !== 'All' || p.equipment !== 'All')
                ? `<button type="button" id="picker-reset-filters" class="text-emerald-400 hover:text-emerald-300 font-bold">Reset Filters</button>`
                : ''}
            </div>

            <!-- Scrollable Exercise List -->
            <div class="space-y-2 max-h-[42vh] overflow-y-auto custom-scroll pr-1">
              ${filtered.length === 0 ? `
                <div class="text-center py-8 text-xs text-slate-400 bg-slate-900/60 rounded-xl border border-slate-800">
                  No exercises match those filters. Try clearing your search or changing equipment.
                </div>
              ` : filtered.map((ex) => {
                const isSelected = ui.picker.selectedIds.has(ex.id);
                const alreadyInDay = !isReplace && existingIdsInDay.has(ex.id);
                return `
                  <div class="p-3 rounded-xl border transition ${isSelected ? 'bg-emerald-500/15 border-emerald-500' : 'bg-slate-900/85 border-slate-800 hover:border-slate-700'}">
                    <div class="flex items-start justify-between gap-2">
                      <div class="min-w-0 flex-1">
                        <div class="flex flex-wrap items-center gap-1.5">
                          <span class="text-xs sm:text-sm font-bold text-white">${esc(ex.name)}</span>
                          ${alreadyInDay ? '<span class="px-1.5 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-emerald-400 border border-emerald-500/30">In Day</span>' : ''}
                        </div>
                        <div class="flex flex-wrap items-center gap-1.5 mt-1">
                          <span class="text-[10px] font-bold px-1.5 py-0.5 rounded ${ex.category === 'Upper Body' ? 'bg-emerald-500/10 text-emerald-300' : 'bg-sky-500/10 text-sky-300'}">${esc(ex.category)}</span>
                          <span class="text-[11px] text-slate-400">${esc(ex.primaryMuscleGroup)} · ${esc(ex.difficultyLevel)}</span>
                          ${host.getEquipBadge(ex.equip)}
                        </div>
                        <p class="text-[11px] text-slate-400 mt-1 line-clamp-2">${esc(ex.description)}</p>
                      </div>
                      <div class="flex flex-col sm:flex-row items-end sm:items-center gap-1.5 shrink-0">
                        <button type="button" data-picker-detail="${esc(ex.id)}" class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-bold text-slate-200 border border-slate-700">Details</button>
                        ${isReplace ? `
                          <button type="button" data-picker-replace="${esc(ex.id)}" class="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-[11px] font-extrabold">Replace</button>
                        ` : `
                          <button type="button" data-picker-toggle="${esc(ex.id)}" class="px-3 py-1.5 rounded-lg text-[11px] font-extrabold transition ${isSelected ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'}">
                            ${isSelected ? '✓ Selected' : '+ Select'}
                          </button>
                        `}
                      </div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>

            ${!isReplace ? `
              <div class="pt-2 border-t border-slate-800 flex items-center justify-between gap-2">
                <span class="text-xs text-slate-400"><strong class="text-white">${ui.picker.selectedIds.size}</strong> selected</span>
                <div class="flex items-center gap-2">
                  <button type="button" data-close-modal class="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300">Cancel</button>
                  <button type="button" id="picker-confirm-add-btn" ${ui.picker.selectedIds.size === 0 ? 'disabled' : ''} class="px-4 py-2 rounded-xl text-xs font-extrabold transition ${ui.picker.selectedIds.size === 0 ? 'bg-slate-800 text-slate-500 cursor-not-allowed' : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'}">
                    Add ${ui.picker.selectedIds.size > 0 ? ui.picker.selectedIds.size : ''} Exercise${ui.picker.selectedIds.size === 1 ? '' : 's'}
                  </button>
                </div>
              </div>
            ` : ''}
          </div>
        `, (box) => {
          box.querySelectorAll('[data-close-modal]').forEach((b) => b.addEventListener('click', host.closeModal));

          box.querySelectorAll('[data-picker-cat]').forEach((b) => {
            b.addEventListener('click', () => {
              ui.picker.category = b.getAttribute('data-picker-cat');
              renderPickerBody();
            });
          });

          const searchInput = box.querySelector('#picker-search-input');
          if (searchInput) {
            searchInput.addEventListener('input', () => {
              const pos = searchInput.selectionStart;
              ui.picker.query = searchInput.value;
              renderPickerBody();
              const nextInput = document.getElementById('picker-search-input');
              if (nextInput) {
                nextInput.focus();
                if (typeof pos === 'number') nextInput.setSelectionRange(pos, pos);
              }
            });
          }

          const mSel = box.querySelector('#picker-muscle-select');
          if (mSel) mSel.addEventListener('change', () => { ui.picker.muscleGroup = mSel.value; renderPickerBody(); });
          const dSel = box.querySelector('#picker-diff-select');
          if (dSel) dSel.addEventListener('change', () => { ui.picker.difficulty = dSel.value; renderPickerBody(); });
          const eSel = box.querySelector('#picker-equip-select');
          if (eSel) eSel.addEventListener('change', () => { ui.picker.equipment = eSel.value; renderPickerBody(); });

          const resetBtn = box.querySelector('#picker-reset-filters');
          if (resetBtn) {
            resetBtn.addEventListener('click', () => {
              ui.picker.query = '';
              ui.picker.category = 'All';
              ui.picker.muscleGroup = 'All';
              ui.picker.difficulty = 'All';
              ui.picker.equipment = 'All';
              renderPickerBody();
            });
          }

          box.querySelectorAll('[data-picker-detail]').forEach((b) => {
            b.addEventListener('click', () => {
              openExerciseDetailModal(b.getAttribute('data-picker-detail'), renderPickerBody);
            });
          });

          box.querySelectorAll('[data-picker-toggle]').forEach((b) => {
            b.addEventListener('click', () => {
              const id = b.getAttribute('data-picker-toggle');
              if (ui.picker.selectedIds.has(id)) ui.picker.selectedIds.delete(id);
              else ui.picker.selectedIds.add(id);
              renderPickerBody();
            });
          });

          box.querySelectorAll('[data-picker-replace]').forEach((b) => {
            b.addEventListener('click', () => {
              const newId = b.getAttribute('data-picker-replace');
              const newEx = db.getById(newId);
              if (!newEx || !replaceTarget) return;
              replaceTarget.exerciseId = newEx.id;
              replaceTarget.mode = newEx.timed ? 'duration' : 'reps';
              replaceTarget.repsOrDuration = `${newEx.repMin}–${newEx.repMax}`;
              replaceTarget.restSec = newEx.restSec || 60;
              host.closeModal();
              host.showToast(`Replaced with ${newEx.name}`);
              host.render();
            });
          });

          const confirmAdd = box.querySelector('#picker-confirm-add-btn');
          if (confirmAdd) {
            confirmAdd.addEventListener('click', () => {
              let added = 0;
              ui.picker.selectedIds.forEach((id) => {
                const ex = db.getById(id);
                if (!ex) return;
                day.exercises.push({
                  uid: uid('exitem'),
                  exerciseId: ex.id,
                  sets: 3,
                  mode: ex.timed ? 'duration' : 'reps',
                  repsOrDuration: `${ex.repMin}–${ex.repMax}`,
                  restSec: ex.restSec || 60
                });
                added++;
              });
              ui.picker.selectedIds = new Set();
              host.closeModal();
              if (added > 0) {
                host.showToast(`Added ${added} exercise${added === 1 ? '' : 's'} to ${DAY_FULL[dayIdx]}`);
              }
              host.render();
            });
          }
        });
      };

      renderPickerBody();
    }

    function openWeeklyPreviewModal(templateObj, isUnsavedDraft) {
      const esc = host.escapeHtml;
      const workoutDaysCount = templateObj.days.filter((d) => !d.isRest).length;
      const totalExercises = templateObj.days.reduce((sum, d) => sum + (d.isRest ? 0 : d.exercises.length), 0);

      host.openModal(`
        <div class="space-y-4">
          <div class="flex items-start justify-between gap-2">
            <div>
              <span class="text-[11px] font-extrabold uppercase tracking-wider text-emerald-400">7-Day Weekly Preview</span>
              <h3 class="text-lg font-extrabold text-white mt-0.5">${esc(templateObj.name || 'Untitled Weekly Plan')}</h3>
              <p class="text-xs text-slate-400">${workoutDaysCount} workout day${workoutDaysCount === 1 ? '' : 's'} · ${7 - workoutDaysCount} rest day${7 - workoutDaysCount === 1 ? '' : 's'} · ${totalExercises} total exercises</p>
            </div>
            <button data-close-modal class="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 shrink-0"><i data-lucide="x" class="w-4 h-4"></i></button>
          </div>

          <div class="space-y-2.5 max-h-[55vh] overflow-y-auto custom-scroll pr-1">
            ${templateObj.days.map((day, idx) => {
              const estMin = estimateDayDurationMin(day);
              return `
                <div class="p-3.5 rounded-xl border ${day.isRest ? 'bg-slate-900/45 border-slate-800/80' : 'bg-slate-900/90 border-slate-700/80'}">
                  <div class="flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2 min-w-0">
                      <span class="text-xs font-extrabold uppercase tracking-wider ${day.isRest ? 'text-slate-500' : 'text-emerald-400'}">${DAY_FULL[idx]}</span>
                      <span class="text-xs font-bold text-white truncate">${day.isRest ? 'Rest & Recovery' : esc(day.workoutName || `Workout ${idx + 1}`)}</span>
                    </div>
                    ${day.isRest
                      ? '<span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-800 text-slate-400">Rest</span>'
                      : `<span class="text-[11px] font-semibold text-slate-400 shrink-0">${day.exercises.length} moves · ~${estMin}m</span>`}
                  </div>
                  ${!day.isRest ? (
                    day.exercises.length === 0
                      ? '<p class="text-[11px] text-amber-400 mt-1.5">No exercises added yet.</p>'
                      : `
                        <div class="mt-2 space-y-1">
                          ${day.exercises.map((item, i) => {
                            const ex = db.getById(item.exerciseId);
                            if (!ex) return '';
                            return `
                              <div class="flex items-center justify-between gap-2 text-[11px] py-1 border-t border-slate-800/80">
                                <span class="text-slate-200 truncate">${i + 1}. ${esc(ex.name)}</span>
                                <span class="text-emerald-400 font-bold shrink-0">${item.sets}×${esc(String(item.repsOrDuration).replace(/\s*(s|sec)$/i, ''))}${item.mode === 'duration' ? 's' : ''} · ${item.restSec}s</span>
                              </div>
                            `;
                          }).join('')}
                        </div>
                      `
                  ) : ''}
                </div>
              `;
            }).join('')}
          </div>

          <div class="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-slate-800">
            <button type="button" data-close-modal class="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300">Close</button>
            ${isUnsavedDraft ? `
              <button type="button" id="preview-save-btn" class="px-4 py-2 rounded-xl bg-slate-700 hover:bg-slate-600 text-white text-xs font-extrabold">Save Template</button>
              <button type="button" id="preview-save-activate-btn" class="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold">Save &amp; Activate</button>
            ` : `
              <button type="button" id="preview-activate-btn" class="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold">Activate This Plan</button>
            `}
          </div>
        </div>
      `, (box) => {
        box.querySelectorAll('[data-close-modal]').forEach((b) => b.addEventListener('click', host.closeModal));
        const saveBtn = box.querySelector('#preview-save-btn');
        if (saveBtn) saveBtn.addEventListener('click', () => { host.closeModal(); saveDraft(false); });
        const saveActBtn = box.querySelector('#preview-save-activate-btn');
        if (saveActBtn) saveActBtn.addEventListener('click', () => { host.closeModal(); saveDraft(true); });
        const actBtn = box.querySelector('#preview-activate-btn');
        if (actBtn) actBtn.addEventListener('click', () => { host.closeModal(); activateTemplate(templateObj.id); });
      });
    }

    function renderLibraryView(state) {
      const esc = host.escapeHtml;
      const templates = state.customTemplates || [];
      const activeId = state.activePlanSource === 'custom' ? state.activeCustomTemplateId : null;

      return `
        <div class="space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 class="text-lg font-extrabold text-white">Your Weekly Template Library</h2>
              <p class="text-xs text-slate-400">Save multiple custom weekly plans and switch anytime — your 90-day progress, streaks, and history stay intact.</p>
            </div>
            <button type="button" id="cpb-new-template-btn" class="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs sm:text-sm transition flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-500/15 shrink-0">
              <i data-lucide="plus" class="w-4 h-4"></i> Create New Weekly Plan
            </button>
          </div>

          ${templates.length === 0 ? `
            <div class="glass-card rounded-2xl p-8 text-center space-y-3 border-dashed border-slate-700">
              <div class="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
                <i data-lucide="clipboard-list" class="w-6 h-6"></i>
              </div>
              <h3 class="text-base font-extrabold text-white">No Custom Weekly Plans Yet</h3>
              <p class="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
                Build your own 1–7 day schedule from scratch using all 125 Upper Body &amp; Lower Body exercises, custom workout names, and editable sets, reps, duration, and rest intervals.
              </p>
              <button type="button" id="cpb-empty-create-btn" class="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold transition">
                Build Your First Custom Plan
              </button>
            </div>
          ` : `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              ${templates.map((tpl) => {
                const isActive = tpl.id === activeId;
                const workoutDays = tpl.days.filter((d) => !d.isRest);
                const totalEx = workoutDays.reduce((s, d) => s + d.exercises.length, 0);
                return `
                  <div class="glass-card rounded-2xl p-5 flex flex-col justify-between gap-4 ${isActive ? 'border-emerald-500/60 ring-1 ring-emerald-500/25' : ''}">
                    <div class="space-y-3">
                      <div class="flex items-start justify-between gap-2">
                        <div class="min-w-0">
                          <div class="flex flex-wrap items-center gap-2">
                            <h3 class="text-base font-extrabold text-white truncate">${esc(tpl.name)}</h3>
                            ${isActive ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">Active 90-Day Plan</span>' : ''}
                          </div>
                          <p class="text-xs text-slate-400 mt-0.5">${workoutDays.length} workout day${workoutDays.length === 1 ? '' : 's'}/wk · ${7 - workoutDays.length} rest · ${totalEx} exercises</p>
                        </div>
                      </div>

                      <!-- 7-Day Mini Strip -->
                      <div class="grid grid-cols-7 gap-1">
                        ${tpl.days.map((d, i) => `
                          <div class="p-1.5 rounded-lg text-center border ${d.isRest ? 'bg-slate-900/50 border-slate-800/80 text-slate-500' : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'}" title="${DAY_FULL[i]}: ${d.isRest ? 'Rest' : esc(d.workoutName || 'Workout')}">
                            <div class="text-[10px] font-extrabold">${DAY_SHORT[i]}</div>
                            <div class="text-[9px] truncate mt-0.5">${d.isRest ? 'Rest' : `${d.exercises.length}ex`}</div>
                          </div>
                        `).join('')}
                      </div>
                    </div>

                    <div class="space-y-2 pt-2 border-t border-slate-800/80">
                      <div class="flex items-center gap-2">
                        ${isActive ? `
                          <button type="button" data-cpb-deactivate class="flex-1 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition">
                            Switch to Standard Plan
                          </button>
                        ` : `
                          <button type="button" data-cpb-activate="${esc(tpl.id)}" class="flex-1 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold transition">
                            Activate Plan
                          </button>
                        `}
                        <button type="button" data-cpb-preview="${esc(tpl.id)}" class="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition">Preview</button>
                        <button type="button" data-cpb-edit="${esc(tpl.id)}" class="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 text-xs font-bold border border-slate-700 transition">Edit</button>
                      </div>
                      <div class="grid grid-cols-3 gap-1.5">
                        <button type="button" data-cpb-rename="${esc(tpl.id)}" class="py-1.5 rounded-lg bg-slate-900/90 hover:bg-slate-800 text-slate-300 text-[11px] font-semibold border border-slate-800 transition">Rename</button>
                        <button type="button" data-cpb-duplicate="${esc(tpl.id)}" class="py-1.5 rounded-lg bg-slate-900/90 hover:bg-slate-800 text-slate-300 text-[11px] font-semibold border border-slate-800 transition">Duplicate</button>
                        <button type="button" data-cpb-delete="${esc(tpl.id)}" class="py-1.5 rounded-lg bg-slate-900/90 hover:bg-rose-500/20 text-rose-400 text-[11px] font-semibold border border-slate-800 hover:border-rose-500/40 transition">Delete</button>
                      </div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          `}
        </div>
      `;
    }

    function renderEditorView() {
      const esc = host.escapeHtml;
      const draft = ui.draft;
      const activeDay = draft.days[ui.selectedDayIdx] || draft.days[0];
      const workoutCount = getWorkoutDayCount(draft.days);
      const estMin = estimateDayDurationMin(activeDay);

      return `
        <div class="space-y-4">
          <!-- Template Name & 1–7 Workout Days Selector -->
          <div class="glass-card rounded-2xl p-4 sm:p-5 space-y-4">
            <div class="flex flex-col md:flex-row md:items-end justify-between gap-3">
              <div class="flex-1">
                <label for="cpb-template-name-input" class="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                  ${draft.id ? 'Editing Weekly Template' : 'New Weekly Plan Name'}
                </label>
                <input id="cpb-template-name-input" type="text" maxlength="60" value="${esc(draft.name)}" placeholder="e.g., Football Speed & Strength, My 5-Day Custom Week..." class="w-full bg-slate-900 border border-slate-700 focus:border-emerald-500 rounded-xl px-3.5 py-2.5 text-sm font-bold text-white outline-none" />
              </div>
              <div class="flex flex-wrap items-center gap-2">
                <button type="button" id="cpb-preview-week-btn" class="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-slate-200 flex items-center gap-1.5">
                  <i data-lucide="eye" class="w-4 h-4 text-sky-400"></i> Preview Week
                </button>
                <button type="button" id="cpb-save-draft-btn" class="px-3.5 py-2.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-xs font-extrabold text-white">
                  Save Template
                </button>
                <button type="button" id="cpb-save-activate-btn" class="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold shadow-md shadow-emerald-500/20">
                  Save &amp; Activate
                </button>
              </div>
            </div>

            <!-- Quick 1–7 Workout Days/Week Bar -->
            <div class="pt-3 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div>
                <div class="text-xs font-bold text-white">Workout Days per Week: <span class="text-emerald-400">${workoutCount} day${workoutCount === 1 ? '' : 's'}</span></div>
                <p class="text-[11px] text-slate-400">Pick 1–7 days or toggle any day independently below. No forced splits.</p>
              </div>
              <div class="grid grid-cols-7 gap-1.5 sm:w-auto">
                ${[1, 2, 3, 4, 5, 6, 7].map((n) => `
                  <button type="button" data-cpb-set-count="${n}" class="w-9 h-9 rounded-lg text-xs font-extrabold border transition ${workoutCount === n ? 'bg-emerald-500 text-slate-950 border-emerald-400' : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-slate-500'}">
                    ${n}
                  </button>
                `).join('')}
              </div>
            </div>
          </div>

          <!-- 7-Day Selector Strip (Mobile & iPad Friendly) -->
          <div class="grid grid-cols-7 gap-1.5 sm:gap-2">
            ${draft.days.map((d, idx) => {
              const selected = idx === ui.selectedDayIdx;
              return `
                <button type="button" data-cpb-select-day="${idx}" class="p-2 sm:p-3 rounded-xl border text-left transition flex flex-col justify-between min-h-[64px] ${selected ? 'bg-emerald-500/15 border-emerald-400 ring-1 ring-emerald-400/30' : 'bg-surface/90 border-slate-800 hover:border-slate-700'}">
                  <div class="flex items-center justify-between gap-1 w-full">
                    <span class="text-[11px] sm:text-xs font-extrabold ${selected ? 'text-emerald-300' : 'text-white'}">${DAY_SHORT[idx]}</span>
                    <span class="w-2 h-2 rounded-full ${d.isRest ? 'bg-slate-600' : 'bg-emerald-400'}"></span>
                  </div>
                  <div class="text-[10px] truncate w-full mt-1 ${d.isRest ? 'text-slate-500' : 'text-slate-300 font-semibold'}">
                    ${d.isRest ? 'Rest' : `${d.exercises.length} move${d.exercises.length === 1 ? '' : 's'}`}
                  </div>
                </button>
              `;
            }).join('')}
          </div>

          <!-- Active Day Editor Card -->
          <div class="glass-card rounded-2xl p-4 sm:p-5 space-y-4">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
              <div>
                <div class="text-xs font-extrabold uppercase tracking-wider text-emerald-400">${DAY_FULL[activeDay.dayIdx]}</div>
                <h3 class="text-base font-extrabold text-white mt-0.5">
                  ${activeDay.isRest ? 'Rest & Recovery Day' : (esc(activeDay.workoutName) || `Workout ${activeDay.dayIdx + 1}`)}
                </h3>
              </div>

              <!-- Independent Workout / Rest Toggle -->
              <div class="inline-flex p-1 rounded-xl bg-slate-900 border border-slate-800 self-start sm:self-auto">
                <button type="button" data-cpb-day-mode="workout" class="px-3.5 py-1.5 rounded-lg text-xs font-extrabold transition ${!activeDay.isRest ? 'bg-emerald-500 text-slate-950' : 'text-slate-400 hover:text-white'}">
                  Workout Day
                </button>
                <button type="button" data-cpb-day-mode="rest" class="px-3.5 py-1.5 rounded-lg text-xs font-extrabold transition ${activeDay.isRest ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white'}">
                  Rest Day
                </button>
              </div>
            </div>

            ${activeDay.isRest ? `
              <div class="p-5 rounded-xl bg-slate-900/60 border border-slate-800 text-center space-y-2">
                <p class="text-sm font-bold text-slate-200">${DAY_FULL[activeDay.dayIdx]} is set as a Rest Day.</p>
                <p class="text-xs text-slate-400">Toggle back to "Workout Day" above anytime if you want to schedule exercises on ${DAY_FULL[activeDay.dayIdx]}.</p>
              </div>
            ` : `
              <!-- Custom Workout Name & Add Exercises Button -->
              <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div class="flex-1">
                  <label for="cpb-day-name-input" class="block text-xs font-bold text-slate-300 mb-1">Custom Workout Name</label>
                  <input id="cpb-day-name-input" type="text" maxlength="60" value="${esc(activeDay.workoutName)}" placeholder="Name this day anything you want (e.g., Push & Core, Legs, Arms)..." class="w-full bg-slate-900 border border-slate-700 focus:border-emerald-500 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-white outline-none" />
                </div>
                <button type="button" id="cpb-add-exercises-btn" class="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs sm:text-sm transition flex items-center justify-center gap-1.5 shrink-0">
                  <i data-lucide="plus-circle" class="w-4 h-4"></i> Add Exercises
                </button>
              </div>

              <!-- Day Exercise List -->
              ${activeDay.exercises.length === 0 ? `
                <div class="p-6 rounded-xl bg-slate-900/60 border border-dashed border-slate-700 text-center space-y-2">
                  <p class="text-xs font-semibold text-slate-300">No exercises added to ${DAY_FULL[activeDay.dayIdx]} yet.</p>
                  <p class="text-[11px] text-slate-400">Tap <strong>Add Exercises</strong> to search and filter across 65 Upper Body and 60 Lower Body movements.</p>
                </div>
              ` : `
                <div class="flex items-center justify-between text-xs text-slate-400">
                  <span><strong class="text-white">${activeDay.exercises.length}</strong> exercise${activeDay.exercises.length === 1 ? '' : 's'} configured</span>
                  <span>Est. session time: <strong class="text-emerald-400">~${estMin} min</strong></span>
                </div>

                <div class="space-y-3">
                  ${activeDay.exercises.map((item, idx) => {
                    const ex = db.getById(item.exerciseId);
                    if (!ex) return '';
                    return `
                      <div class="p-3.5 sm:p-4 rounded-xl bg-slate-900/85 border border-slate-800 space-y-3">
                        <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                          <div class="min-w-0">
                            <div class="flex flex-wrap items-center gap-1.5">
                              <span class="w-6 h-6 rounded-lg bg-slate-800 text-emerald-400 text-xs font-extrabold flex items-center justify-center shrink-0">${idx + 1}</span>
                              <span class="text-sm font-bold text-white">${esc(ex.name)}</span>
                              <span class="px-1.5 py-0.5 rounded text-[10px] font-bold ${ex.category === 'Upper Body' ? 'bg-emerald-500/15 text-emerald-300' : 'bg-sky-500/15 text-sky-300'}">${esc(ex.category)}</span>
                              ${host.getEquipBadge(ex.equip)}
                            </div>
                            <div class="text-[11px] text-slate-400 mt-1">${esc(ex.primaryMuscleGroup)} · ${esc(ex.difficultyLevel)}</div>
                          </div>

                          <!-- Action Controls: Reorder, Details, Replace, Remove -->
                          <div class="flex flex-wrap items-center gap-1 shrink-0">
                            <button type="button" data-cpb-move-up="${esc(item.uid)}" ${idx === 0 ? 'disabled' : ''} title="Move Up" aria-label="Move exercise up" class="p-1.5 rounded-lg border border-slate-700 text-xs ${idx === 0 ? 'bg-slate-900 text-slate-600 cursor-not-allowed' : 'bg-slate-800 hover:bg-slate-700 text-slate-200'}">
                              <i data-lucide="arrow-up" class="w-3.5 h-3.5"></i>
                            </button>
                            <button type="button" data-cpb-move-down="${esc(item.uid)}" ${idx === activeDay.exercises.length - 1 ? 'disabled' : ''} title="Move Down" aria-label="Move exercise down" class="p-1.5 rounded-lg border border-slate-700 text-xs ${idx === activeDay.exercises.length - 1 ? 'bg-slate-900 text-slate-600 cursor-not-allowed' : 'bg-slate-800 hover:bg-slate-700 text-slate-200'}">
                              <i data-lucide="arrow-down" class="w-3.5 h-3.5"></i>
                            </button>
                            <button type="button" data-cpb-item-detail="${esc(ex.id)}" class="px-2 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[11px] font-bold text-slate-200">
                              Guide
                            </button>
                            <button type="button" data-cpb-replace="${esc(item.uid)}" class="px-2 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[11px] font-bold text-emerald-300">
                              Replace
                            </button>
                            <button type="button" data-cpb-remove="${esc(item.uid)}" title="Remove Exercise" aria-label="Remove exercise" class="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-500/20 border border-slate-700 hover:border-rose-500/40 text-rose-400">
                              <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                            </button>
                          </div>
                        </div>

                        <!-- Sets / Reps or Duration / Rest Controls -->
                        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-slate-800/80">
                          <div>
                            <label class="block text-[10px] font-bold uppercase text-slate-400 mb-1">Sets</label>
                            <input type="number" min="1" max="12" data-cpb-edit-sets="${esc(item.uid)}" value="${item.sets}" class="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-bold text-white" />
                          </div>
                          <div>
                            <label class="block text-[10px] font-bold uppercase text-slate-400 mb-1">Type</label>
                            <select data-cpb-edit-mode="${esc(item.uid)}" class="w-full bg-slate-950 border border-slate-700 rounded-lg px-2 py-1.5 text-xs font-bold text-slate-200">
                              <option value="reps" ${item.mode === 'reps' ? 'selected' : ''}>Reps</option>
                              <option value="duration" ${item.mode === 'duration' ? 'selected' : ''}>Duration (sec)</option>
                            </select>
                          </div>
                          <div>
                            <label class="block text-[10px] font-bold uppercase text-slate-400 mb-1">${item.mode === 'duration' ? 'Seconds' : 'Reps'}</label>
                            <input type="text" maxlength="20" data-cpb-edit-target="${esc(item.uid)}" value="${esc(item.repsOrDuration)}" placeholder="${item.mode === 'duration' ? '30–45' : '8–12'}" class="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-bold text-white" />
                          </div>
                          <div>
                            <label class="block text-[10px] font-bold uppercase text-slate-400 mb-1">Rest (sec)</label>
                            <input type="number" min="15" max="300" step="5" data-cpb-edit-rest="${esc(item.uid)}" value="${item.restSec}" class="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-bold text-white" />
                          </div>
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>
              `}
            `}
          </div>
        </div>
      `;
    }

    function renderView() {
      const state = host.getState();
      const esc = host.escapeHtml;
      const activeTpl = state.activePlanSource === 'custom'
        ? (state.customTemplates || []).find((t) => t.id === state.activeCustomTemplateId)
        : null;

      return `
        <div class="space-y-5 fade-in pb-4">
          <!-- Header & Active Plan Status Banner -->
          <div class="glass-card rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-emerald-500/25">
            <div>
              <div class="flex flex-wrap items-center gap-2">
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">v2.5 Custom Builder</span>
                <span class="text-xs text-slate-400">125 Exercises · Upper Body &amp; Lower Body</span>
              </div>
              <h1 class="text-2xl font-extrabold text-white mt-1.5">Custom Weekly Plan Builder</h1>
              <p class="text-xs sm:text-sm text-slate-400 mt-0.5">
                Currently active for your 90-day challenge:
                ${activeTpl
                  ? `<strong class="text-emerald-400">${esc(activeTpl.name)}</strong> (Custom Weekly Plan)`
                  : `<strong class="text-sky-300">Standard Plan Builder</strong>`}
              </p>
            </div>

            <div class="inline-flex p-1 rounded-xl bg-slate-900 border border-slate-800 self-start lg:self-auto">
              <button type="button" data-cpb-subtab="library" class="px-4 py-2 rounded-lg text-xs font-extrabold transition flex items-center gap-1.5 ${ui.subTab === 'library' ? 'bg-emerald-500 text-slate-950' : 'text-slate-300 hover:text-white'}">
                <i data-lucide="folder-kanban" class="w-4 h-4"></i> Template Library (${(state.customTemplates || []).length})
              </button>
              <button type="button" data-cpb-subtab="editor" class="px-4 py-2 rounded-lg text-xs font-extrabold transition flex items-center gap-1.5 ${ui.subTab === 'editor' ? 'bg-emerald-500 text-slate-950' : 'text-slate-300 hover:text-white'}">
                <i data-lucide="pencil-ruler" class="w-4 h-4"></i> Plan Editor
              </button>
            </div>
          </div>

          ${ui.subTab === 'library' ? renderLibraryView(state) : renderEditorView()}
        </div>
      `;
    }

    function attachListeners(root) {
      root.querySelectorAll('[data-cpb-subtab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          ui.subTab = btn.getAttribute('data-cpb-subtab');
          host.render();
        });
      });

      const newBtn = root.querySelector('#cpb-new-template-btn');
      if (newBtn) newBtn.addEventListener('click', openNewDraft);
      const emptyBtn = root.querySelector('#cpb-empty-create-btn');
      if (emptyBtn) emptyBtn.addEventListener('click', openNewDraft);

      // Library actions
      root.querySelectorAll('[data-cpb-activate]').forEach((b) => {
        b.addEventListener('click', () => activateTemplate(b.getAttribute('data-cpb-activate')));
      });
      root.querySelectorAll('[data-cpb-deactivate]').forEach((b) => {
        b.addEventListener('click', deactivateCustomPlan);
      });
      root.querySelectorAll('[data-cpb-preview]').forEach((b) => {
        b.addEventListener('click', () => {
          const tpl = host.getState().customTemplates.find((t) => t.id === b.getAttribute('data-cpb-preview'));
          if (tpl) openWeeklyPreviewModal(tpl, false);
        });
      });
      root.querySelectorAll('[data-cpb-edit]').forEach((b) => {
        b.addEventListener('click', () => openEditTemplate(b.getAttribute('data-cpb-edit')));
      });
      root.querySelectorAll('[data-cpb-rename]').forEach((b) => {
        b.addEventListener('click', () => openRenameModal(b.getAttribute('data-cpb-rename')));
      });
      root.querySelectorAll('[data-cpb-duplicate]').forEach((b) => {
        b.addEventListener('click', () => duplicateTemplate(b.getAttribute('data-cpb-duplicate')));
      });
      root.querySelectorAll('[data-cpb-delete]').forEach((b) => {
        b.addEventListener('click', () => openDeleteModal(b.getAttribute('data-cpb-delete')));
      });

      // Editor actions
      const tplNameInput = root.querySelector('#cpb-template-name-input');
      if (tplNameInput) {
        tplNameInput.addEventListener('input', () => {
          ui.draft.name = tplNameInput.value;
        });
      }

      const previewWeekBtn = root.querySelector('#cpb-preview-week-btn');
      if (previewWeekBtn) {
        previewWeekBtn.addEventListener('click', () => openWeeklyPreviewModal(ui.draft, true));
      }
      const saveDraftBtn = root.querySelector('#cpb-save-draft-btn');
      if (saveDraftBtn) saveDraftBtn.addEventListener('click', () => saveDraft(false));
      const saveActBtn = root.querySelector('#cpb-save-activate-btn');
      if (saveActBtn) saveActBtn.addEventListener('click', () => saveDraft(true));

      root.querySelectorAll('[data-cpb-set-count]').forEach((b) => {
        b.addEventListener('click', () => {
          applyWorkoutDayCount(Number(b.getAttribute('data-cpb-set-count')));
          host.render();
        });
      });

      root.querySelectorAll('[data-cpb-select-day]').forEach((b) => {
        b.addEventListener('click', () => {
          ui.selectedDayIdx = Number(b.getAttribute('data-cpb-select-day'));
          host.render();
        });
      });

      root.querySelectorAll('[data-cpb-day-mode]').forEach((b) => {
        b.addEventListener('click', () => {
          const mode = b.getAttribute('data-cpb-day-mode');
          const day = ui.draft.days[ui.selectedDayIdx];
          if (!day) return;
          if (mode === 'rest') {
            if (getWorkoutDayCount(ui.draft.days) <= 1 && !day.isRest) {
              host.showToast('A weekly plan needs at least 1 workout day.', true);
              return;
            }
            day.isRest = true;
          } else {
            day.isRest = false;
            if (!day.workoutName.trim()) day.workoutName = `Workout ${day.dayIdx + 1}`;
          }
          host.render();
        });
      });

      const dayNameInput = root.querySelector('#cpb-day-name-input');
      if (dayNameInput) {
        dayNameInput.addEventListener('input', () => {
          const day = ui.draft.days[ui.selectedDayIdx];
          if (day) day.workoutName = dayNameInput.value;
        });
      }

      const addExBtn = root.querySelector('#cpb-add-exercises-btn');
      if (addExBtn) {
        addExBtn.addEventListener('click', () => openExercisePickerModal(ui.selectedDayIdx, null));
      }

      const activeDay = ui.draft.days[ui.selectedDayIdx];
      if (!activeDay) return;

      root.querySelectorAll('[data-cpb-move-up]').forEach((b) => {
        b.addEventListener('click', () => {
          const itemUid = b.getAttribute('data-cpb-move-up');
          const idx = activeDay.exercises.findIndex((x) => x.uid === itemUid);
          if (idx > 0) {
            const tmp = activeDay.exercises[idx - 1];
            activeDay.exercises[idx - 1] = activeDay.exercises[idx];
            activeDay.exercises[idx] = tmp;
            host.render();
          }
        });
      });

      root.querySelectorAll('[data-cpb-move-down]').forEach((b) => {
        b.addEventListener('click', () => {
          const itemUid = b.getAttribute('data-cpb-move-down');
          const idx = activeDay.exercises.findIndex((x) => x.uid === itemUid);
          if (idx >= 0 && idx < activeDay.exercises.length - 1) {
            const tmp = activeDay.exercises[idx + 1];
            activeDay.exercises[idx + 1] = activeDay.exercises[idx];
            activeDay.exercises[idx] = tmp;
            host.render();
          }
        });
      });

      root.querySelectorAll('[data-cpb-item-detail]').forEach((b) => {
        b.addEventListener('click', () => openExerciseDetailModal(b.getAttribute('data-cpb-item-detail'), null));
      });

      root.querySelectorAll('[data-cpb-replace]').forEach((b) => {
        b.addEventListener('click', () => openExercisePickerModal(ui.selectedDayIdx, b.getAttribute('data-cpb-replace')));
      });

      root.querySelectorAll('[data-cpb-remove]').forEach((b) => {
        b.addEventListener('click', () => {
          const itemUid = b.getAttribute('data-cpb-remove');
          activeDay.exercises = activeDay.exercises.filter((x) => x.uid !== itemUid);
          host.render();
        });
      });

      root.querySelectorAll('[data-cpb-edit-sets]').forEach((inp) => {
        inp.addEventListener('change', () => {
          const item = activeDay.exercises.find((x) => x.uid === inp.getAttribute('data-cpb-edit-sets'));
          if (item) {
            item.sets = clamp(inp.value, 1, 12, 3);
            inp.value = String(item.sets);
          }
        });
      });

      root.querySelectorAll('[data-cpb-edit-mode]').forEach((sel) => {
        sel.addEventListener('change', () => {
          const item = activeDay.exercises.find((x) => x.uid === sel.getAttribute('data-cpb-edit-mode'));
          if (item) {
            item.mode = sel.value === 'duration' ? 'duration' : 'reps';
            host.render();
          }
        });
      });

      root.querySelectorAll('[data-cpb-edit-target]').forEach((inp) => {
        inp.addEventListener('input', () => {
          const item = activeDay.exercises.find((x) => x.uid === inp.getAttribute('data-cpb-edit-target'));
          if (item) item.repsOrDuration = String(inp.value || '').slice(0, 20);
        });
      });

      root.querySelectorAll('[data-cpb-edit-rest]').forEach((inp) => {
        inp.addEventListener('change', () => {
          const item = activeDay.exercises.find((x) => x.uid === inp.getAttribute('data-cpb-edit-rest'));
          if (item) {
            item.restSec = clamp(inp.value, 15, 300, 60);
            inp.value = String(item.restSec);
          }
        });
      });
    }

    return {
      getUI: () => ui,
      openNewDraft,
      openEditTemplate,
      saveDraft,
      activateTemplate,
      deactivateCustomPlan,
      duplicateTemplate,
      applyWorkoutDayCount,
      renderView,
      attachListeners,
      openExerciseDetailModal,
      openWeeklyPreviewModal
    };
  }

  global.BAREFORM_CUSTOM_BUILDER = Object.freeze({
    VERSION: '2.5.0',
    createEmptyDraft,
    sanitizeTemplate,
    sanitizeTemplatesList,
    compileTemplateToWeeklyPlan,
    createController
  });
})(typeof window !== 'undefined' ? window : globalThis);
