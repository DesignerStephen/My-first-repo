// Counter functionality
class Counter {
    constructor() {
        this.count = 0;
        this.countElement = document.getElementById('count');
        this.incrementBtn = document.getElementById('increment');
        this.decrementBtn = document.getElementById('decrement');
        this.resetBtn = document.getElementById('reset');
        
        this.init();
    }
    
    init() {
        this.incrementBtn.addEventListener('click', () => this.increment());
        this.decrementBtn.addEventListener('click', () => this.decrement());
        this.resetBtn.addEventListener('click', () => this.reset());
        this.updateDisplay();
    }
    
    increment() {
        this.count++;
        this.updateDisplay();
        this.animateCount();
    }
    
    decrement() {
        this.count--;
        this.updateDisplay();
        this.animateCount();
    }
    
    reset() {
        this.count = 0;
        this.updateDisplay();
        this.animateCount();
    }
    
    updateDisplay() {
        this.countElement.textContent = this.count;
    }
    
    animateCount() {
        this.countElement.style.transform = 'scale(1.2)';
        setTimeout(() => {
            this.countElement.style.transform = 'scale(1)';
        }, 200);
    }
}

// Todo List functionality
class TodoList {
    constructor() {
        this.todos = [];
        this.todoInput = document.getElementById('todoInput');
        this.todoList = document.getElementById('todoList');
        this.addBtn = document.getElementById('addTodo');
        
        this.init();
    }
    
    init() {
        this.addBtn.addEventListener('click', () => this.addTodo());
        this.todoInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.addTodo();
            }
        });
        this.loadTodos();
    }
    
    addTodo() {
        const text = this.todoInput.value.trim();
        if (text === '') return;
        
        const todo = {
            id: Date.now(),
            text: text,
            completed: false
        };
        
        this.todos.push(todo);
        this.todoInput.value = '';
        this.render();
        this.saveTodos();
    }
    
    toggleTodo(id) {
        const todo = this.todos.find(t => t.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            this.render();
            this.saveTodos();
        }
    }
    
    deleteTodo(id) {
        this.todos = this.todos.filter(t => t.id !== id);
        this.render();
        this.saveTodos();
    }
    
    render() {
        this.todoList.innerHTML = '';
        this.todos.forEach(todo => {
            const li = document.createElement('li');
            li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
            
            li.innerHTML = `
                <span class="todo-text">${todo.text}</span>
                <div class="todo-actions">
                    <button class="todo-btn complete" onclick="todoList.toggleTodo(${todo.id})">
                        ${todo.completed ? 'Undo' : 'Complete'}
                    </button>
                    <button class="todo-btn delete" onclick="todoList.deleteTodo(${todo.id})">
                        Delete
                    </button>
                </div>
            `;
            
            this.todoList.appendChild(li);
        });
    }
    
    saveTodos() {
        localStorage.setItem('todos', JSON.stringify(this.todos));
    }
    
    loadTodos() {
        const saved = localStorage.getItem('todos');
        if (saved) {
            this.todos = JSON.parse(saved);
            this.render();
        }
    }
}

// Color Changer functionality
class ColorChanger {
    constructor() {
        this.colorDisplay = document.getElementById('colorDisplay');
        this.randomBtn = document.getElementById('randomColor');
        this.cycleBtn = document.getElementById('cycleColors');
        this.colors = [
            '#667eea', '#764ba2', '#f093fb', '#f5576c',
            '#4facfe', '#00f2fe', '#43e97b', '#38f9d7',
            '#fa709a', '#fee140', '#a8edea', '#fed6e3',
            '#ff9a9e', '#fecfef', '#fecfef', '#ffecd2'
        ];
        this.currentColorIndex = 0;
        this.cycleInterval = null;
        
        this.init();
    }
    
    init() {
        this.randomBtn.addEventListener('click', () => this.randomColor());
        this.cycleBtn.addEventListener('click', () => this.toggleCycle());
        this.updateDisplay(this.colors[0]);
    }
    
    randomColor() {
        const randomColor = this.colors[Math.floor(Math.random() * this.colors.length)];
        this.updateDisplay(randomColor);
        this.stopCycle();
    }
    
    toggleCycle() {
        if (this.cycleInterval) {
            this.stopCycle();
        } else {
            this.startCycle();
        }
    }
    
    startCycle() {
        this.cycleBtn.textContent = 'Stop Cycle';
        this.cycleBtn.classList.add('btn-danger');
        this.cycleBtn.classList.remove('btn-secondary');
        
        this.cycleInterval = setInterval(() => {
            this.currentColorIndex = (this.currentColorIndex + 1) % this.colors.length;
            this.updateDisplay(this.colors[this.currentColorIndex]);
        }, 1000);
    }
    
    stopCycle() {
        if (this.cycleInterval) {
            clearInterval(this.cycleInterval);
            this.cycleInterval = null;
            this.cycleBtn.textContent = 'Cycle Colors';
            this.cycleBtn.classList.remove('btn-danger');
            this.cycleBtn.classList.add('btn-secondary');
        }
    }
    
    updateDisplay(color) {
        this.colorDisplay.style.background = `linear-gradient(45deg, ${color}, ${this.darkenColor(color, 20)})`;
        this.colorDisplay.textContent = color.toUpperCase();
    }
    
    darkenColor(color, percent) {
        const num = parseInt(color.replace("#", ""), 16);
        const amt = Math.round(2.55 * percent);
        const R = (num >> 16) - amt;
        const G = (num >> 8 & 0x00FF) - amt;
        const B = (num & 0x0000FF) - amt;
        return "#" + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
            (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
            (B < 255 ? B < 1 ? 0 : B : 255)).toString(16).slice(1);
    }
}

// Utility functions
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#48bb78' : type === 'error' ? '#f56565' : '#667eea'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add CSS for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all components
    const counter = new Counter();
    const todoList = new TodoList();
    const colorChanger = new ColorChanger();
    
    // Make todoList globally accessible for onclick handlers
    window.todoList = todoList;
    
    // Show welcome notification
    setTimeout(() => {
        showNotification('Welcome! The app is ready to use.', 'success');
    }, 1000);
    
    // Add some demo todos if none exist
    if (todoList.todos.length === 0) {
        const demoTodos = [
            'Click the + button to increment counter',
            'Add your own tasks to the todo list',
            'Try the color changer buttons'
        ];
        
        demoTodos.forEach((text, index) => {
            setTimeout(() => {
                todoList.todos.push({
                    id: Date.now() + index,
                    text: text,
                    completed: false
                });
                todoList.render();
                todoList.saveTodos();
            }, 2000 + (index * 500));
        });
    }
});

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + Enter to add todo
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        if (document.activeElement === document.getElementById('todoInput')) {
            todoList.addTodo();
        }
    }
    
    // Escape to clear todo input
    if (e.key === 'Escape') {
        document.getElementById('todoInput').value = '';
        document.getElementById('todoInput').blur();
    }
});
