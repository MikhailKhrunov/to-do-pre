const items = [
	"Сделать проектную работу",
	"Полить цветы",
	"Пройти туториал по Реакту",
	"Сделать фронт для своего проекта",
	"Прогуляться по улице в солнечный день",
	"Помыть посуду",
];

const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");

function loadTasks() {
	try {
		const saved = JSON.parse(localStorage.getItem('tasks'));
		return Array.isArray(saved) ? saved : items;
	} catch {
		localStorage.clear();
		return items;
	}
}

function createItem(item) {
	const template = document.getElementById("to-do__item-template");
	const clone = template.content.querySelector(".to-do__item").cloneNode(true);
  	const textElement = clone.querySelector(".to-do__item-text");
  	const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
  	const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
  	const editButton = clone.querySelector(".to-do__item-button_type_edit");
	let backToDef = item;
	textElement.textContent = item;
	deleteButton.addEventListener('click', () => {
		clone.remove();
		saveTasks(getTasksFromDOM());
	});
	duplicateButton.addEventListener('click', () => {
		const itemName = textElement.textContent;
		const newItem = createItem(itemName);
		listElement.prepend(newItem);
		saveTasks(getTasksFromDOM());
	});
	editButton.addEventListener('click', () => {
		backToDef = textElement.textContent;
		textElement.setAttribute('contenteditable', 'true');
		textElement.focus();
	});
	textElement.addEventListener('keydown', (evt) => {
		if (evt.key === 'Enter') {
			evt.preventDefault();
			textElement.blur();
		}
	});
	textElement.addEventListener('blur', () => {
		textElement.setAttribute('contenteditable', 'false');
		if (textElement.textContent.trim() === '') {
			textElement.textContent = backToDef;
		} else {
			textElement.textContent = textElement.textContent.trim();
		}
		saveTasks(getTasksFromDOM());
	})
	return clone;
}

function getTasksFromDOM() {
	const itemsNamesElements = document.querySelectorAll('.to-do__item-text');
	const tasks = [];
	itemsNamesElements.forEach(task => {
		tasks.push(task.textContent);
	});
	return tasks;
}

function saveTasks(tasks) {
	localStorage.setItem('tasks', JSON.stringify(tasks));
}

let prevItems = loadTasks();
prevItems = prevItems.filter(item => typeof item === 'string' && item.trim() !== '');

prevItems.forEach(item => {
	const taskElement = createItem(item);
	listElement.append(taskElement);
});
// saveTasks(items);

formElement.addEventListener('submit', evt => {
	evt.preventDefault();
	const text = inputElement.value.trim();
	if (text === '') {
		return;
	}
	listElement.prepend(createItem(text));
	saveTasks(getTasksFromDOM());
	inputElement.value = '';
})