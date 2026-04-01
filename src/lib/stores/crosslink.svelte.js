// Shared reactive state for cross-linking between sections
let _highlightedClassId = $state('');
let _highlightedInstructorId = $state('');
let _highlightedScheduleClassId = $state('');

/** @type {ReturnType<typeof setTimeout> | undefined} */
let _classTimer;
/** @type {ReturnType<typeof setTimeout> | undefined} */
let _instrTimer;
/** @type {ReturnType<typeof setTimeout> | undefined} */
let _schedTimer;

const HIGHLIGHT_DURATION = 5500;

export const crosslink = {
	get highlightedClassId() {
		return _highlightedClassId;
	},
	get highlightedInstructorId() {
		return _highlightedInstructorId;
	},
	get highlightedScheduleClassId() {
		return _highlightedScheduleClassId;
	},

	/** Highlight a class card in the carousel */
	highlightClass(/** @type {string} */ id) {
		_highlightedClassId = id;
		clearTimeout(_classTimer);
		_classTimer = setTimeout(() => {
			_highlightedClassId = '';
		}, HIGHLIGHT_DURATION);
	},

	/** Highlight an instructor card */
	highlightInstructor(/** @type {string} */ id) {
		_highlightedInstructorId = id;
		clearTimeout(_instrTimer);
		_instrTimer = setTimeout(() => {
			_highlightedInstructorId = '';
		}, HIGHLIGHT_DURATION);
	},

	/** Highlight matching schedule slots */
	highlightScheduleSlots(/** @type {string} */ classId) {
		_highlightedScheduleClassId = classId;
		clearTimeout(_schedTimer);
		_schedTimer = setTimeout(() => {
			_highlightedScheduleClassId = '';
		}, HIGHLIGHT_DURATION);
	}
};
