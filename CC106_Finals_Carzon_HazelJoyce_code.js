// 1. Singleton Pattern //
class TaskManager {
    constructor() {
        if (TaskManager.instance) {
            return TaskManager.instance;
        }
        this.tasks = [];
        TaskManager.instance = this;
    }
    addTask(task) {
        this.tasks.push(task);
    }
    getTasks() {
        return this.tasks;
    }
    deleteTask(id) {
        this.tasks = this.tasks.filter(task => task.id !== id);
    }
}

const manager1 = new TaskManager();
const manager2 = new TaskManager();

manager1.addTask({ id: 1, title: "Studying a lesson" });

console.log(manager1.getTasks());
console.log(manager2.getTasks());
console.log(manager1 === manager2); // true


// 2. Factory Pattern //
class Task {
    constructor(id, title, priority) {
        this.id = id;
        this.title = title;
        this.priority = priority;
        this.status = "Pending";
    }
    completeTask() {
        this.status = "Completed";
    }
}

class NormalTask extends Task {
    constructor(id, title) {
        super(id, title, "Low");
    }
}

class PriorityTask extends Task {
    constructor(id, title) {
        super(id, title, "High");
    }
}

class TaskFactory {
    static createTask(type, id, title) {
        if (type === "normal") {
            return new NormalTask(id, title);
        }
        if (type === "priority") {
            return new PriorityTask(id, title);
        }
    }
}

const task1 = TaskFactory.createTask("normal", 1, "Do homework");
const task2 = TaskFactory.createTask("priority", 2, "Finish project");

console.log(task1);
console.log(task2);


// 3. Single Responsibility Principle (SRP) //
class Task {
    constructor(id, title, priority = "Low") {
	this.id = id;
        this.title = title;
        this.priority = priority;
        this.status = "Pending";
    }
    markCompleted() {
        this.status = "Completed";
    }
}