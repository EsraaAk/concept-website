// Language store with localStorage persistence
const STORAGE_KEY = 'aybike-lang';

let _lang = $state(
	typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_KEY) || 'tr' : 'tr'
);

export const lang = {
	get current() {
		return _lang;
	},
	set current(v) {
		_lang = v;
		if (typeof localStorage !== 'undefined') localStorage.setItem(STORAGE_KEY, v);
	},
	toggle() {
		this.current = _lang === 'tr' ? 'en' : 'tr';
	}
};
